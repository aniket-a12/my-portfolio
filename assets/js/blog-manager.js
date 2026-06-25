 function addBlog(){

    const title =
    document.getElementById("blogTitle").value;

    const content =
    document.getElementById("blogContent").value;

    const category =
    document.getElementById("blogCategory").value;

    const imageFile =
    document.getElementById("blogImage").files[0];

    if(
        title === "" ||
        content === "" ||
        !imageFile
    ){
        alert("Fill all fields");
        return;
    }

    const reader =
    new FileReader();

    reader.onload = function(e){

        let blogs =
        JSON.parse(
        localStorage.getItem("blogs")
        ) || [];

        blogs.push({

            id: Date.now(),

            title: title,

            content: content,

            category: category,

            image: e.target.result,

            date: new Date().toLocaleDateString()

        });

        localStorage.setItem(
        "blogs",
        JSON.stringify(blogs)
        );

        alert("Blog Published");

        loadBlogs();

    };

    reader.readAsDataURL(imageFile);

}