import dotenv from 'dotenv';
import app from './app';

// load environment variables
dotenv.config();

const start = async () => {
  try {
    const port = Number(process.env.PORT) || 4000;

    await app.listen({ port });

    console.log(`Server started on port ${port}`);
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

start();
