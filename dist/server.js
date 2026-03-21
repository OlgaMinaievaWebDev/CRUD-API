"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const app_1 = __importDefault(require("./app"));
// load environment variables
dotenv_1.default.config();
const start = async () => {
    try {
        const port = Number(process.env.PORT) || 4000;
        await app_1.default.listen({ port });
        console.log(`Server started on port ${port}`);
    }
    catch (error) {
        app_1.default.log.error(error);
        process.exit(1);
    }
};
start();
