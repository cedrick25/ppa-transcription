
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { useEffect } from 'react';
import dayjs from 'dayjs';

const Dashboard = () => {
    const {
        transcript,
        interimTranscript,
        finalTranscript,
        resetTranscript
    } = useSpeechRecognition()

    // useEffect(() => {
    //     console.log(dayjs(new Date()).format('MM.DD.YYYY H:mm:s a'));
    // }, [transcript]);

    useEffect(() => {
        console.log(finalTranscript)
        console.log(dayjs(new Date()).format('MM.DD.YYYY H:mm:s a'));
    }, [finalTranscript]);

    // useEffect(() => {
    //     console.log(interimTranscript)
    //     console.log(dayjs(new Date()).format('MM.DD.YYYY H:mm:s a'));
    // }, [interimTranscript]);

    if (!SpeechRecognition.browserSupportsSpeechRecognition()) {
        return null
    }

    // if (!('webkitSpeechRecognition' in window)) {
    //     // window.upgrade();
    //     console.log('not supported');
    // } else {
    //     var recognition = new window.webkitSpeechRecognition();
    //     recognition.continuous = true;
    //     recognition.interimResults = true;
    //     console.log(recognition);
    //     console.log('supported');

    //     recognition.onresult = event => {
    //         // console.log(event)
    //         console.log('Ended:' + dayjs(event.timeStamp).format('MM.DD.YYYY H:mm:s a'))
    //     }

    //     recognition.onspeechstart = event => {
    //         console.log('Started:' + dayjs(event.timeStamp).format('MM.DD.YYYY H:mm:s a'))
    //     }

    //     // recognition.onend = event => {
    //     //     console.log(activity)
    //     // }
    // }

    return (
        <div className="px-3 md:px-0">
            {/* <button onClick={() => recognition.start()}>Start</button>
            <button onClick={() => recognition.stop()}>Stop</button> */}
            <button onClick={() => SpeechRecognition.startListening({ continuous: true })}>Start</button>
            <button onClick={SpeechRecognition.stopListening}>Stop</button>
            <button onClick={resetTranscript}>Reset</button>
            <p>{transcript}</p>
            <p className="mt-5">{interimTranscript}</p>


            <table className="table-auto">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Views</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Intro to CSS</td>
                        <td>Adam</td>
                        <td>858</td>
                    </tr>
                    <tr className="bg-emerald-200">
                        <td>A Long and Winding Tour of the History of UI Frameworks and Tools and the Impact on Design</td>
                        <td>Adam</td>
                        <td>112</td>
                    </tr>
                    <tr>
                        <td>Intro to JavaScript</td>
                        <td>Chris</td>
                        <td>1,280</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default Dashboard;