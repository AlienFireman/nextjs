module.exports = {
  apps: [
    {
      name: "nextjs",
      script: "node_modules/.bin/next",
      args: "start -p 3010",
      env: { NODE_ENV: "production" },
    },
  ],
};
