let container = d3.select("#spotify-list");
const tooltip = d3.select("#tooltip");
d3.json("https://raw.githubusercontent.com/JBreitenbr/Music-Genres/refs/heads/main/artsy.json").then(data => {
    const items = container.selectAll(".artist-item")
      .data(data)
      .enter()
      .append("div")
      .attr("class", "artist-item");
items.append("img")
      .attr("src", d => d.artist_pic)
      .attr("alt", d => d.artist).on("mouseover", (event, d) => {
tooltip.transition()
.duration(200)
.style("opacity", 0.9);
  tooltip.html(`Artist: ${d.artist}<br/>Score: ${d.artist_score}<br/>Unique songs played: ${d.art_unique_tracks}<br/>Played on: ${d.art_unique_days} days<br/>Minutes played: ${d.sum_dur_min}<br/>Longest streak: ${d.streak} days <br/>Top day: ${d.top_day}`)
.style("left", (event.pageX + 10) + "px")
.style("top", (event.pageY - 28) + "px");
}).on("mouseout", (d) => {
tooltip.transition()
.duration(500)
.style("opacity", 0);
});
 const details = items.append("div")
      .attr("class", "track-details");

    // Append Track Name
    details.append("div")
      .attr("class", "artist-name")
      .text(d => d.artist);

    // Append Artist Name
    details.append("div")
      .attr("class", "genres-name")
      .text(d => d.genres);});
