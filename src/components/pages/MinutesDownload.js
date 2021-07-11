import { useState, useContext, useEffect } from 'react';
import { useParams, Link } from "react-router-dom";
import { useQuery } from 'react-query';
import { AuthContext } from '../../contexts/AuthContext';
import { PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import axios from 'axios';
import classnames from 'classnames';
import MinutesDocument from '../partials/MinutesDocument';

const MinutesDownload = ({ history }) => {
    const { meeting_id } = useParams();
    const [auth,] = useContext(AuthContext);
    const [host, setHost] = useState();

    const meeting = useQuery('meeting_details', () => axios.get(`/Meetings/get/meeting_id/${meeting_id}`), {
        enabled: typeof meeting_id !== 'undefined',
        onSuccess: response => {
            const { user_account_id: host, closed_at: isClosed } = response.data.payload;

            if (!isClosed) history.replace('/meetings')

            setHost(host);
        },
        onError: () => history.replace('/meetings'),
    });

    const title = (meeting.isError || meeting.isError) ? 'Meeting' : meeting?.data?.data?.payload.meeting_name;
    const pdfTitle = title + ' - Minutes of the Meeting';

    useEffect(() => {
        if (typeof host !== 'undefined' && (auth.user.user_type !== '1' && auth.user.id !== host)) history.replace('/meetings');

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [host]);

    return (
        <div className="min-h-screen flex flex-col space-y-10">
            <div className="flex-grow-0 flex justify-between items-start">
                <div className="flex flex-col">
                    <Link to={`/meetings/${meeting_id}`} title="Visit Meeting" className="text-gray-700 text-xl font-bold uppercase hover:text-light-blue-600">{title}</Link>
                    <p className="text-gray-500 text-sm font-semibold tracking-wide mt-1">
                        <Link to={`/meetings/${meeting_id}/minutes`} title="Edit Minutes of the Meeting" className="mr-2 font-semibold text-light-blue-400 hover:text-light-blue-600 focus:outline-none">Minutes of the Meeting</Link>
                        &gt; Download Minutes
                    </p>
                </div>

                {
                    meeting.isLoading || meeting.isError || meeting.data.data.payload.length < 1
                        ? <button className="pl-2 pr-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded cursor-not-allowed flex items-center opacity-50">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            Download
                        </button>
                        : <PDFDownloadLink
                            document={<MinutesDocument title={pdfTitle} details={meeting.data.data.payload} />}
                            fileName={pdfTitle + '.pdf'}
                        >
                            {
                                ({
                                    // blob, 
                                    // url, 
                                    loading,
                                    error
                                }) =>
                                    <button className={classnames({
                                        'pl-2 pr-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded cursor-not-allowed flex items-center opacity-50': loading || error,
                                        'pl-2 pr-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none flex items-center': !loading && !error
                                    })}>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                        </svg>
                                        Download
                                    </button>
                            }
                        </PDFDownloadLink>
                }
            </div>
            {
                meeting.isLoading
                    ? <div className="bg-white shadow rounded text-gray-600 text-sm p-5 flex-grow">Loading...</div>
                    : meeting.isError || meeting.data.data.payload.length < 1
                        ? <div className="bg-white shadow rounded text-gray-600 text-sm p-5">No results found.</div>
                        : <PDFViewer className="flex-grow">
                            <MinutesDocument title={pdfTitle} details={meeting.data.data.payload} />
                        </PDFViewer>
            }
        </div>
    );

};

export default MinutesDownload;