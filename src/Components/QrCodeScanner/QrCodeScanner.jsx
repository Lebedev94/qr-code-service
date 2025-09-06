import {Scanner} from '@yudiel/react-qr-scanner'
import {useState} from "react";
import s from './qrCodeScanner.module.css'
import {SCAN_DATA} from "../../constants";

export const QrCodeScanner = () => {
    const [value, setValue] = useState(null);

    const scanHandler = (result) => {
        setValue(result[0].rawValue);

        const prevData = JSON.parse(localStorage.getItem(SCAN_DATA) || '[]')

        localStorage.setItem(SCAN_DATA, JSON.stringify(
            [...prevData, result[0].rawValue]));
    }

    const settings = {
        audio: false,
        finder: false,
    }
    const styleSettings = {
        container: {
            width: 350
        }
    }

    return (
        <div className={s.container}>
           <Scanner
               components={settings}
               styles={styleSettings}
               onScan={scanHandler} />
            <p className={s.result}>{value}</p>
        </div>
    )
}