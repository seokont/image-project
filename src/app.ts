import express, { Application, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import * as dotenv from "dotenv";

import elementRoutes from "./routes/elements.route";
import userRoutes from "./routes/users.route";
import { connectDB } from "./models";
import { notFoundHandler, errorHandler } from "./middlewares/error.middleware";
import logger from "./utils/logger.util";

dotenv.config();

class App {
  public app: Application;
  private port: number;

  constructor() {
    this.app = express();
    this.port = parseInt(process.env.PORT || "3000", 10);

    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
    this.initializeDatabase();
  }

  private initializeMiddlewares(): void {
    // Security
    this.app.use(helmet());

    // CORS
    this.app.use(
      cors({
        origin: process.env.CORS_ORIGIN || "*",
        credentials: true,
      })
    );

    // Body parser
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));

    // Logging
    if (process.env.NODE_ENV !== "test") {
      this.app.use(
        morgan("combined", {
          stream: {
            write: (message: string) => logger.http(message.trim()),
          },
        })
      );
    }
  }

  private initializeRoutes(): void {
    // Health check
    this.app.get("/health", (_req: Request, res: Response) => {
      res.status(200).json({
        success: true,
        message: "Server is healthy",
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
      });
    });

    // API routes
    this.app.use("/api/v1/users", userRoutes);
    this.app.use("/api/v1/elements", elementRoutes);

    // API documentation
    this.app.get("/api/v1/docs", (_req: Request, res: Response) => {
      res.status(200).json({
        success: true,
        message: "API Documentation",
        endpoints: {
          users: {
            GET: "/api/v1/users",
            POST: "/api/v1/users",
            GET_BY_ID: "/api/v1/users/:id",
            PUT: "/api/v1/users/:id",
            DELETE: "/api/v1/users/:id",
            TOGGLE_ACTIVE: "/api/v1/users/:id/toggle-active",
            STATS: "/api/v1/users/stats",
          },
          elements: {
            GET: "/api/v1/elements",
            POST: "/api/v1/elements",
            GET_BY_ID: "/api/v1/elements/:id",
            PUT: "/api/v1/elements/:id",
            DELETE: "/api/v1/elements/:id",
          },
        },
      });
    });
  }

  private initializeErrorHandling(): void {
    this.app.use(notFoundHandler);
    this.app.use(errorHandler);
  }

  private async initializeDatabase(): Promise<void> {
    await connectDB();
  }

  public listen(): void {
    this.app.listen(this.port, () => {
      logger.info(`Server is running on port ${this.port}`);
      logger.info(`Environment: ${process.env.NODE_ENV}`);
      logger.info(`API URL: http://localhost:${this.port}/api/v1`);
      logger.info(`Health check: http://localhost:${this.port}/health`);
      logger.info(`PHPMyAdmin: http://localhost:8080`);
    });
  }

  public getServer(): Application {
    return this.app;
  }
}

export default App;
