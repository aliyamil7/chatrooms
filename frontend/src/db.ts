import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAT0I9uEnk_EAv2ypXVBth61VmNQJxyKv0",
  authDomain: "todo-app-yamil.firebaseapp.com",
  databaseURL: "https://todo-app-yamil-default-rtdb.firebaseio.com",
  projectId: "todo-app-yamil",
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
