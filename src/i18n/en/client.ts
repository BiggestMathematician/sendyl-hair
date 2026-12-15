import type { ClientDictionary } from "@/i18n/fr/client";
import type { Shape } from "@/i18n/shape";
import common from "./common";
import emails from "./emails";
import home from "./home";
import shop from "./shop";
import product from "./product";
import checkout from "./checkout";
import account from "./account";
import admin from "./admin";

const client: Shape<ClientDictionary> = { common, emails, home, shop, product, checkout, account, admin };

export default client;
