 import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    query,
    orderBy
}
from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";


// =========================
// CLOUDINARY IMAGE UPLOAD
// =========================

async function uploadImage(file){

    const formData = new FormData();

    formData.append("file", file);

    formData.append(
        "upload_preset",
        "aniket-atre"
    );

    const response = await fetch(

        "https://api.cloudinary.com/v1_1/vin7imsk/image/upload",

        {
            method:"POST",
            body:formData
        }

    );

    const data = await response.json();

    return data.secure_url;

}



// =========================
// ADD BLOG
// =========================

window.addBlog = async function(){

    const title =
    document.getElementById("blogTitle").value.trim();

    const content =
    document.getElementById("blogContent").value.trim();

    const category =
    document.getElementById("blogCategory").value.trim();

    const imageFile =
    document.getElementById("blogImage").files[0];

    if(
        title==="" ||
        content==="" ||
        category==="" ||
        !imageFile
    ){

        alert("Please fill all fields.");

        return;

    }

    try{

        alert("Uploading Image...");

        const imageUrl =
        await uploadImage(imageFile);

        await addDoc(

            collection(db,"blogs"),

            {

                title,

                content,

                category,

                image:imageUrl,

                date:new Date().toLocaleDateString()

            }

        );

        alert("Blog Published Successfully");

        document.getElementById("blogTitle").value="";
        document.getElementById("blogContent").value="";
        document.getElementById("blogCategory").value="";
        document.getElementById("blogImage").value="";

        loadBlogs();

    }

    catch(error){

        console.error(error);

        alert("Error : "+error.message);

    }

}



// =========================
// LOAD BLOGS
// =========================

window.loadBlogs = async function(){

    const list =
    document.getElementById("blogList");

    if(!list) return;

    list.innerHTML="Loading...";

    const q =
    query(
        collection(db,"blogs"),
        orderBy("date","desc")
    );

    const snapshot =
    await getDocs(q);

    list.innerHTML="";

    snapshot.forEach((docSnap)=>{

        const blog =
        docSnap.data();

        list.innerHTML += `

        <div class="dash-card">

            <img
            src="${blog.image}"
            class="admin-thumb">

            <h2>

            ${blog.title}

            </h2>

            <p>

            ${blog.category}

            </p>

            <p>

            ${blog.content}

            </p>

            <small>

            ${blog.date}

            </small>

            <br><br>

            <button
            onclick="deleteBlog('${docSnap.id}')">

            Delete

            </button>

        </div>

        `;

    });

}



// =========================
// DELETE BLOG
// =========================

window.deleteBlog = async function(id){

    if(
        !confirm(
        "Delete this blog?"
        )
    ) return;

    await deleteDoc(

        doc(db,"blogs",id)

    );

    loadBlogs();

}



// =========================
// AUTO LOAD
// =========================

window.onload = function(){

    checkAdmin();

    loadBlogs();

};