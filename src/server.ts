import app from "./app.js";

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
      console.log('test')
      console.log(`up http://localhost:${PORT} in ${process.env.NODE_ENV} mode`);
});
