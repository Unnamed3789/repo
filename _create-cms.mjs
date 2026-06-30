import { readFileSync } from "fs";
const siteConfig = JSON.parse(readFileSync("site.config.json", "utf-8"));
const erxes_endpoint = process.env.ERXES_ENDPOINT || siteConfig.erxes_endpoint;
const erxes_app_token = process.env.ERXES_APP_TOKEN || siteConfig.erxes_app_token;

const response = await fetch(erxes_endpoint, {
  method: "POST",
  headers: { "Content-Type": "application/json", "x-app-token": erxes_app_token },
  body: JSON.stringify({
    query: `mutation CpContentCreateCMS($input: ContentCMSInput) { cpContentCreateCMS(input: $input) { _id name description clientPortalId language languages postUrlField createdAt updatedAt } }`,
    variables: {
      input: {
        name: siteConfig.name,
        description: siteConfig.extra_notes || "Tour website",
        clientPortalId: siteConfig.client_portal_id,
        content: "CMS for mongoliansecrethistory",
        language: "en",
        languages: ["en", "mn"],
        postUrlField: "slug",
      },
    },
  }),
});

const data = await response.json();
if (data.errors) {
  console.error("Error:", JSON.stringify(data.errors, null, 2));
  process.exit(1);
}
console.log(JSON.stringify(data.data.cpContentCreateCMS, null, 2));
