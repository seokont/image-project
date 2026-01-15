import { Sequelize } from "sequelize";
import config from "../config/database.config";
import logger from "../utils/logger.util";
import User from "./user.model";
import Element from "./element.model";

const env = process.env.NODE_ENV || "development";
const dbConfig = config[env];

const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    logging: dbConfig.logging,
    pool: dbConfig.pool,
    retry: {
      max: 10, // Максимальное количество попыток
      timeout: 30000, // Таймаут для каждой попытки
    },
    define: {
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  }
);

// Инициализация моделей
const UserModel = User(sequelize);
const ElementModel = Element(sequelize);

interface Models {
  User: typeof UserModel;
  Element: typeof ElementModel;
  [key: string]: any;
}

const models: Models = {
  User: UserModel,
  Element: ElementModel,
};

// Функция для установки ассоциаций (если понадобится в будущем)
const associateModels = (): void => {
  // Здесь можно добавить ассоциации между моделями
  // Например:
  // models.User.hasMany(models.Post, { foreignKey: 'userId' });
  // models.Post.belongsTo(models.User, { foreignKey: 'userId' });
};

// Вызываем ассоциации
associateModels();

const connectDB = async (): Promise<void> => {
  let retries = 10;

  while (retries) {
    try {
      await sequelize.authenticate();
      logger.info("Database connection established successfully.");

      // Синхронизация только в development
      if (process.env.NODE_ENV === "development") {
        await sequelize.sync({ alter: true });
        logger.info("Database synchronized.");
      }
      return;
    } catch (error) {
      retries -= 1;
      logger.error(
        `Unable to connect to the database. ${retries} retries left...`,
        error
      );

      if (retries === 0) {
        logger.error("Max retries reached. Exiting...");
        process.exit(1);
      }

      // Ждем 5 секунд перед следующей попыткой
      await new Promise((resolve) => setTimeout(resolve, 5000));
    }
  }
};

// Экспорт
export { sequelize, UserModel as User, ElementModel as Element, connectDB };

export type { Models };

export default models;
