import mongoose from "mongoose";
import dotenv from "dotenv";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import User from "../models/User.js";
import connectDB from "../config/db.js";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const envPath = resolve(scriptDirectory, "../.env");

const getEmailArgument = () => {
  const args = process.argv.slice(2);

  if (
    args.length !== 2 ||
    args[0] !== "--email" ||
    !args[1] ||
    args[1].startsWith("--")
  ) {
    throw new Error(
      "Usage: npm run create-admin -- --email <registered-user-email>"
    );
  }

  return args[1].trim().toLowerCase();
};

const createAdmin = async () => {
  let exitCode = 0;
  let connected = false;

  try {
    const email = getEmailArgument();
    dotenv.config({ path: envPath });

    if (!process.env.MONGO_URI) {
      throw new Error(`MONGO_URI is missing from ${envPath}`);
    }

    await connectDB();
    connected = true;

    const user = await User.findOneAndUpdate(
      { email },
      { $set: { role: "admin" } },
      { returnDocument: "after", runValidators: true }
    ).select("email role");

    if (!user) {
      throw new Error(`No registered user found with email "${email}"`);
    }

    console.log(`Admin role granted to ${user.email}`);
  } catch (error) {
    console.error("Admin account setup failed:", error.message);
    exitCode = 1;
  } finally {
    if (connected) {
      try {
        await mongoose.disconnect();
        console.log("MongoDB disconnected");
      } catch (error) {
        console.error("Failed to disconnect from MongoDB:", error.message);
        exitCode = 1;
      }
    }
  }

  process.exitCode = exitCode;
};

await createAdmin();
