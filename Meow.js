class Numb {
    constructor(m, e) { // mantissa exponent
        this.mantissa = m;
        this.exponent = e;
    }
    getInfo() {
        let exp = this.exponent;
        if (exp >= 1e6) {
            const exp2 = `1e${Math.log10(exp)}`
            exp = exp2;
        }
        const s = `${this.mantissa}e${exp}`
        return s;
    }
    exportinfo() {
        const s = `${this.mantissa}e${this.exponent}`
        return s
    }
    clone() {
        var clonea = new Numb(this.mantissa, this.exponent);
        return clonea;
    }
    refine() {
        if (this.mantissa >= 10) {
            for (let i = 0; this.mantissa >= 10; i++) {
                this.mantissa = this.mantissa / 10;
                this.exponent = this.exponent + 1;
            }
        }
    }
    add(num) {
        if (!num instanceof Numb) { // is it real or not
            throw new Error("Gambare gambare")
        }
        if (num.mantissa && num.exponent) {
            const difference = this.exponent - num.exponent;
            if (difference <= 0) {
                if (difference < -3) {
                    this.mantissa = num.mantissa;
                    this.exponent = num.exponent;
                    return true
                }
                this.mantissa = this.mantissa + num.mantissa/Math.pow(10,difference)
            }
            if (difference > 0) {
                if (difference > 3) {
                    return false
                }
                this.mantissa = this.mantissa + num.mantissa / Math.pow(10, difference)
            }
        }
        return this
    }
    sub(num) {
        if (!num instanceof Numb) { // is it real or not
            throw new Error("Gambare gambare")
        }
        if (num.mantissa && num.exponent) {
            const difference = this.exponent - num.exponent;
            if (difference <= 0) {
                if (difference < -3) {
                    this.mantissa = num.mantissa;
                    this.exponent = num.exponent;
                }
                this.mantissa = this.mantissa - num.mantissa / Math.pow(10, difference)
            }
            if (difference > 0) {
                if (difference > 3) {
                    return false
                }
                this.mantissa = this.mantissa - num.mantissa / Math.pow(10, difference)
            }
        }
        return this
    }
    mul(num) {
        if (!num instanceof Numb) { // is it real or not
            throw new Error("Gambare gambare")
        }
        this.mantissa = Math.round(this.mantissa * num.mantissa * 1000) / 1000
        this.exponent = this.exponent + num.exponent
        return this
    }
    div(num) {
        if (!num instanceof Numb) { // is it real or not
            throw new Error("Gambare gambare")
        }
        this.mantissa = Math.round(this.mantissa / num.mantissa * 1000) / 1000
        this.exponent = this.exponent - num.exponent;
        return this
    }
    pow(num) {
        if(!num instanceof Numb) { // is it real or not
            throw new Error("Gambare gambare")
        }
        if (num.exponent != 0) {
            this.exponent = this.exponent * Math.pow(10, num.exponent) // 1e3^1e1 = 1e3*10=1e30
            return this
        } else {
            this.exponent = this.exponent * num.mantissa // 1e3^2=1e6
            return this
        }
    }
    log(b) {
        if (b == 10) {
            this.mantissa = this.exponent;
            this.exponent = 0;
            this.refine()
        } else { // heavy approximation because im Stupid(TM)
            if (b == 2) {
                this.mantissa = Math.round(this.exponent * 3.32 * 1000) / 1000;
                this.exponent = 0;
                this.refine();
            }
            if (b == 3) {
                this.mantissa = Math.round(this.exponent * 2.06 * 1000) / 1000;
                this.exponent = 0;
                this.refine();
            }
            if (b == 4) {
                this.mantissa = Math.round(this.exponent * 1.65 * 1000) / 1000;
                this.exponent = 0;
                this.refine();
            }
        }
        return this
    }
}
export default class { Numb }