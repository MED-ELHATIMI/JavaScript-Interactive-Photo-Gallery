function upDate(previewPic) {
    // Step 3: Add console.log for debugging
    console.log("upDate triggered!");
    console.log("Alt text:", previewPic.alt);
    console.log("Source:", previewPic.src);
    
    // Step 4: Update the text of the element with id "image"
    document.getElementById("image").innerHTML = previewPic.alt;
    
    // Step 5: Update the background image of the element with id "image"
    document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
    
    // Alternative using querySelector (uncomment if preferred):
    // document.querySelector("#image").innerHTML = previewPic.alt;
    // document.querySelector("#image").style.backgroundImage = "url('" + previewPic.src + "')";
}

function undo() {
    // Step 6: Reset the background image to original (empty)
    document.getElementById("image").style.backgroundImage = "url('')";
    
    // Reset the text to original
    document.getElementById("image").innerHTML = "Hover over an image below to display here.";
    
    // Alternative using querySelector:
    // document.querySelector("#image").style.backgroundImage = "url('')";
    // document.querySelector("#image").innerHTML = "Hover over an image below to display here.";
}