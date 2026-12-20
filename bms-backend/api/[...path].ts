import app from "../src/app";
import connectDB from "../src/config/db";
import type { IncomingMessage, ServerResponse } from "node:http";

let connection: Promise<void> | undefined;

export default async function handler(
  request: IncomingMessage,
  response: ServerResponse
) {
  try {
    connection ??= connectDB();
    await connection;
    app(request, response);
  } catch (error) {
    connection = undefined;
    console.error("Database connection failed", error);
    response.statusCode = 503;
    response.end("Service temporarily unavailable");
  }
}
