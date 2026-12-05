import Numb from './Meow.js'

class plrData {
    constructor() {
        this.data = {
            resource: new Numb(1, 1)
        };
    }
    assumeBaseValues() {
        this.resource = new Numb(1,1)
    }
    toJson() {
        let json = ""
        this.data.resource = this.resource.exportinfo();
        console.log(this.resource.exportinfo())
        json = JSON.stringify(this.data)
        return json
    }
    fromJson(json) {
        let parsed = ""
        parsed = JSON.parse(json)
        if (parsed == "") {
            this.assumeBaseValues()
            return false
        }
        console.log(parsed.resource)
    }
}




// --------------------------------------------------------------------

let plrDat = new plrData();
document.addEventListener('DOMContentLoaded', () => {
    const stor = localStorage.getItem("plrdata")
    console.log(stor)
    if (stor) {
        plrDat.assumeBaseValues();
        //plrDat.fromJson(stor)
    } else {
        plrDat.assumeBaseValues();
    }
    let timerS = setInterval(
        function bam(){
            localStorage.setItem("plrdata", plrDat.toJson())
            console.log("chunga changa")
        }
    ,5000)
});

