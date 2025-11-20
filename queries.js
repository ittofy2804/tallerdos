import db from "./firebaseService.js";
import { Filter } from "firebase-admin/firestore";

//GetAll
async function GettAllCapitals(collectionName, document, condition, value) {

    const citiesRef = db.collection(collectionName);
    const snapshot = await citiesRef.where(document, condition, value).get();

    if (snapshot.empty) {
        console.log("It's empty");
        return;
    }

    snapshot.forEach(doc => {
        console.log(doc.id, "=>", doc.data());
    })
}
await GettAllCapitals("home", "social_stratum", "==", 3 );

//AND
async function AndQuery(collectionName, document, condition, value, document2, condition2, value2) {
    const citiesRef = db.collection(collectionName);
    const snapshot = await citiesRef
                        .where(document, condition, value)
                        .where(document2, condition2, value2)
                        .get();

    if (snapshot.empty) {
        console.log("It's empty");
        return;
    }

    snapshot.forEach(doc => {
        console.log(doc.id, "=>", doc.data());
    })                    


}
await AndQuery("home", "social_stratum", "==", 3, "municipality", "==", "Sincelejo");

//Or
async function OrQuery(collectionName, document, condition, value, document2, condition2, value2) {
    const citiesRef = db.collection(collectionName);
    const snapshot = await citiesRef.where(
                        Filter.or(
                            Filter.where(document, condition, value),
                            Filter.where(document2, condition2, value2)
                        )).get();

    if (snapshot.empty) {
        console.log("It's empty");
        return;
    }

    snapshot.forEach(doc => {
        console.log(doc.id, "=>", doc.data());
    })                    


}

await OrQuery("home", "social_stratum", "==", 5, "municipality", "==", "valledupar");

//Order By and Limit
async function OrderByAndLimit(collectionName, document) {
    const citiesRef = db.collection(collectionName);
    const snapshot = await citiesRef.orderBy(document).limit(4).get();
                       

    if (snapshot.empty) {
        console.log("It's empty");
        return;
    }

    snapshot.forEach(doc => {
        console.log(doc.id, "=>", doc.data());
    })                    


}

await OrderByAndLimit("home", "social_stratum");



