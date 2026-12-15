// Dictionnaire envoyé au navigateur : sans les longs textes des pages de contenu
import common from "./common";
import emails from "./emails";
import home from "./home";
import shop from "./shop";
import product from "./product";
import checkout from "./checkout";
import account from "./account";
import admin from "./admin";

const client = { common, emails, home, shop, product, checkout, account, admin };

export default client;
export type ClientDictionary = typeof client;
