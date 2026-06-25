/* ======================================
   PUBLIC BLOG LOADER
====================================== */


function showBlogs(){



let blogs =

JSON.parse(

localStorage.getItem("blogs")

) || [];






let container =

document.getElementById(
"publicBlogs"
);






if(!container)

return;






container.innerHTML="";








if(blogs.length===0){



container.innerHTML = `


<div class="card">


<h2>

No Blogs Available

</h2>


<p>

Admin panel se blogs add kare.

</p>


</div>


`;

return;


}









blogs.reverse().forEach((blog)=>{



container.innerHTML += `


<div class="card blog-card">

<img
src="${blog.image}"
class="blog-thumb"
alt="${blog.title}">



<div class="blog-tag">

${blog.category}

</div>




<h2>

${blog.title}

</h2>



<p>
${blog.content.substring(0, 250)}...
</p>





<div class="blog-meta">


Published:

${blog.date}


</div>


<a href="single-blog.html?id=${blog.id}"
class="read-btn">

Read More →

</a>


</div>



`;



});



}








window.onload = showBlogs;