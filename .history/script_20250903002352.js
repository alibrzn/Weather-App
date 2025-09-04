const Cities = [
    {city: "Tehran", deg: 19, max: 24, min: 18},
    {city: "Mashhad", deg: 24, max: 26, min: 12},
    {city: "Tabriz", deg: 20, max: 12, min: 3},
    {city: "Shiraz", deg: 30, max: 18, min: 14}
]

let $ = document
const inp_value = $.getElementById('inp-value')
const p_deg     = $.getElementById('p-deg')
const p_city    = $.getElementById('p-city')
const p_max = $.getElementById('p-max')
const p_min = $.getElementById('p-min')

inp_value.addEventListener('keypress', function(event) {
    
    if (event.key === "Enter") {
        
        console.log(inp_value.value)

        Cities.forEach(function (citys) {

            if (citys.city === inp_value.value) {

                p_city.innerHTML = citys.city
                p_deg.innerHTML  = citys.deg
                p_max.innerHTML  = citys.max
                p_min.innerHTML  = citys.min

            }

        })

    }
    else {

        console.log("Not Found City")

    }

})

