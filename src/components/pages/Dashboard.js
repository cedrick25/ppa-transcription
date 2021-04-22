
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


            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis fugiat nemo voluptate, expedita adipisci doloribus omnis non debitis quam facere asperiores quas nihil vero ducimus laudantium beatae minus. Dolores, illo.
        </div>
    );
};

export default Dashboard;