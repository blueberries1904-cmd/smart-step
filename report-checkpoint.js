document.getElementById("submitReportBtn").addEventListener("click", function(){
    let description = document.getElementById("reportDescription").value;
    let media = document.getElementById("reportMedia").files[0];
    if(description){
        alert("Report submitted successfully!");
        // You can send description + media to backend here
    } else {
        alert("Please provide a description.");
    }
});
