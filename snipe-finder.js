(function(){
    alert("Snipe Finder loaded! You will cancel manually — this is safe.");
    const keyword = prompt("Enter part of the village name, target, or arrival time to find your snipe:");
    if (!keyword) {
        alert("No keyword entered. Exiting.");
        return;
    }
    const rows = document.querySelectorAll("#commands_table tr");
    let found = 0;
    rows.forEach(row => {
        if (row.innerText.toLowerCase().includes(keyword.toLowerCase())) {
            row.style.backgroundColor = "yellow"; // highlight
            row.scrollIntoView({behavior: "smooth", block: "center"});
            found++;
        }
    });
    if (found === 0) {
        alert("No matching commands found!");
    } else {
        alert(found + " command(s) highlighted. Click cancel manually.");
    }
})();
