FROM node:22-alpine

WORKDIR /app
COPY crypto_compat.js keygen.js publish.js server.js test_protocol.js ./

ENV PORT=8787
ENV HOST=0.0.0.0
ENV STORAGE_DIR=/data/storage

VOLUME ["/data/storage"]
EXPOSE 8787

CMD ["node", "server.js"]
