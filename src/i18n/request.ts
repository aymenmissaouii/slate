import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async () => {
  const locale = "fr";
  console.log("locale", locale);
  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
