# Use a Node.js base image
FROM node:22.15-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json to install dependencies
COPY package*.json ./

# Install application dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose the port your Express app listens on
EXPOSE 4000

# Command to run the application when the container starts
CMD [ "node", "src/app.js" ]