import express from "express";
import routes from './routes/router.mjs';
import cookieParser from "cookie-parser";
import session from "express-session";

const app = express();
app.use(express.json());
app.use(cookieParser("forge grid"));
app.use(
  session({
    secret: "vishiyam top secret",
    saveUninitialized: false,
    resave: false,
    cookie: {
      maxAge: 60000 * 60,
    }
  }));
app.use(routes);

const PORT = 3000;

app.get("/", (req, res) => {
  res.cookie("user", "Admin", {maxAge: 60000 * 60, signed: true});
  console.log(req.session);
  console.log(req.session.id)
  res.send({ msg: "Root" });
});

app.listen(PORT, () => {
  console.log(`App is running on ${PORT}`);
});
