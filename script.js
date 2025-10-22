// The minimum prediction confidence.
const threshold = 0.9;
let uI = document.getElementById("uI");
let btn = document.getElementById("submit");
let cTP = document.getElementById("sII");

btn.addEventListener('click', () => {
    tW();
});

// Load the model. Users optionally pass in a threshold and an array of
// labels to include.
let tW = () => {
    console.log("Se comprobará " + uI.value);
    toxicity.load(threshold).then(model => {
      const sentences = [uI.value];
    
      model.classify(sentences).then(predictions => {
        // `predictions` is an array of objects, one for each prediction head,
        // that contains the raw probabilities for each input along with the
        // final prediction in `match` (either `false` or `true`).
        // If neither prediction exceeds the threshold, `match` is `null`.
        cTP.innerHTML += `
            <tr>
                <td style="border-bottom: 1px solid #FFF; text-align: center">${uI.value}</td>
                <td style="border-bottom: 1px solid #FFF; text-align: center">${predictions[0].results[0].match}</td>
                <td style="border-bottom: 1px solid #FFF; text-align: center">${predictions[1].results[0].match}</td>
                <td style="border-bottom: 1px solid #FFF; text-align: center">${predictions[2].results[0].match}</td>
                <td style="border-bottom: 1px solid #FFF; text-align: center">${predictions[3].results[0].match}</td>
                <td style="border-bottom: 1px solid #FFF; text-align: center">${predictions[4].results[0].match}</td>
                <td style="border-bottom: 1px solid #FFF; text-align: center">${predictions[5].results[0].match}</td>
                <td style="border-bottom: 1px solid #FFF; text-align: center"; text-align: center>${predictions[6].results[0].match}</td>
            </tr>
        `;
        console.log(predictions);
        /*
        prints:
        {
          "label": "identity_attack",
          "results": [{
            "probabilities": [0.9659664034843445, 0.03403361141681671],
            "match": false
          }]
        },
        {
          "label": "insult",
          "results": [{
            "probabilities": [0.08124706149101257, 0.9187529683113098],
            "match": true
          }]
        },
        ...
        predictions[n].results[n].match
         */
      });
    });
}

/* <div
style="align-items: left; margin-top: 50px">
    <p style="color: #FFF">${uI.value}</p>
    <br>
    <p style="color: #FFF">${predictions[0].label}--------${predictions[0].results[0].match}</p>
    <p style="color: #FFF">${predictions[1].label}--------${predictions[1].results[0].match}</p>
    <p style="color: #FFF">${predictions[2].label}--------${predictions[2].results[0].match}</p>
    <p style="color: #FFF">${predictions[3].label}--------${predictions[3].results[0].match}</p>
    <p style="color: #FFF">${predictions[4].label}--------${predictions[4].results[0].match}</p>
    <p style="color: #FFF">${predictions[5].label}--------${predictions[5].results[0].match}</p>
    <p style="color: #FFF">${predictions[6].label}--------${predictions[6].results[0].match}</p>
</div> */