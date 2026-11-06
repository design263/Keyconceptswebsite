import svgCaptcha from "svg-captcha";
import { createChallenge } from "../services/captchaStore.js";

export const createCaptcha = (req, res) => {
  const captcha = svgCaptcha.create({
    size: 5,
    ignoreChars: "0oO1ilI",
    noise: 2,
    color: true,
    background: "#f8fafc",
    width: 180,
    height: 50,
  });

  const id = createChallenge(captcha.text);

  return res.json({ id, svg: captcha.data });
};
