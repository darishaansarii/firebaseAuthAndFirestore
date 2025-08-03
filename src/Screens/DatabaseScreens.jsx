import React from "react";
import { db } from "../config/firebase";
import { doc, setDoc, collection,query, addDoc, deleteDoc, updateDoc, getDoc, getDocs } from "firebase/firestore";
import { Link } from "react-router-dom";

export const DatabaseScreens = () => {
    const saveData = async () => {
        try{
            let userObj = {
                name: "Darisha",
                age: 19,
                email: "darishaansarii@gmail.com"
            };

            // const data = await addDoc(collection(db, "Users"), userObj);
            const data = await setDoc(doc(db, "users", "123"), userObj)
            console.log("Saved data successfully, ", data);
            
        } catch(err) {
            console.log(err); 
        }
    }

    const saveData2 = async() => {
        let userObj2 = {
            name: "Hashim",
            age: 34,
            email: "adhakardar@gmail.com"
        };

        const data2 = await setDoc(doc(db, "users", "456"), userObj2);
        console.log("Saved data successfully! ", data2);
        
    }

    const delData = async() => {
        try{
            await deleteDoc(doc(db, "users", "123"));
            console.log("Deleted successfully!");
            
        } catch(err) {
            console.log(err);
        }
    }

    const updateData = async() => {
        try{
            await updateDoc(doc(db, "users", "123"), {
                name: "Farhana"
            });
            console.log("Update data successfully!");
            
        } catch(err) {
            console.log(err);
        }
    }

    const getDocu = async() => {
        const docSnap = await getDoc(doc(db, "users", "123"));
        if(docSnap.exists()) {
            console.log("Document data: ", docSnap.data());
        } else {
            console.log("No such data exists!");
        }
    }

    const getAllData = async () => {
        const getAllData = await query(getDocs(collection(db, "users")));
        getAllData.forEach((doc) => {
            console.log(doc.id, "=>", doc.data());
        });        
    }
    return (
        <>
            <h1>Database Screens</h1>
            <button onClick={saveData}>Add Data</button>
            <br /><br />
            <button onClick={saveData2}>Add Data 2</button>
            <br /><br />
            <button onClick={delData}>Delete Data</button>
            <br /><br />
            <button onClick={updateData}>Update Data</button>
            <br /><br />
            <button onClick={getDocu}>Get Data</button>
            <br /><br />
            <button onClick={getAllData}>Get all data</button>

            <br /><br />
            <Link to="/">Go back</Link>
        </>
    )
}