FROM node:18
WORKDIR /app
COPY src/ .
CMD ["node","app.js"]
EXPOSE 3000
