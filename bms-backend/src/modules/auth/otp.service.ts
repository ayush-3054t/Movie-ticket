import crypto from 'crypto'
import { config } from '../../config/config';


// generate otp
export const generateOTP = () => {
    const opt = crypto.randomInt(1000, 9999);
    return opt;
}

//hash otp
export const hashOTP = (data: string) => {
    if (!config.hashingSecret) {
        throw new Error("Hashing secret is not defined")
    }
    return crypto.createHmac('sha256', config.hashingSecret).update(data).digest('hex')
}

//verify otp
export const verifyOTP = (hashedOTP: string, data: string) => {
    const newHashedOTP = hashOTP(data)

    console.log("otp is verified")
    return newHashedOTP === hashedOTP
}