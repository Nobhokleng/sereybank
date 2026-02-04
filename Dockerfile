# Use official Node.js image (LTS) - Better compatibility with Expo/Ngrok
FROM node:20-bookworm-slim

# Set the working directory
WORKDIR /app

# Install dependencies (ensure we have git/procps if needed)
# apt-get update && apt-get install -y git && rm -rf /var/lib/apt/lists/*

# Copy package files
COPY package.json ./

# Install dependencies using npm
RUN npm install

# Copy the rest of the application code
COPY . .

# Command to run the application for Expo Go with tunnel
# We use npx to ensure we use the local expo binary
CMD ["npx", "expo", "start", "--tunnel"]
