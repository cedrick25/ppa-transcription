import { useState, useContext, useEffect } from 'react';
import { useParams, Link } from "react-router-dom";
import { useQuery } from 'react-query';
import { AuthContext } from '../../contexts/AuthContext';
import { PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import axios from 'axios';
import dayjs from 'dayjs';
import classnames from 'classnames';
import TranscriptionDocument from '../partials/TranscriptionDocument';

const Transcript = ({ history }) => {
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
    const [version, setVersion] = useState('ORIGINAL');
    const pdfTitle = title + ' Transcript - ' + version;

    useEffect(() => {
        if (typeof host !== 'undefined' && (auth.user.user_type !== '1' && auth.user.id !== host)) history.replace('/meetings');

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [host]);

    const getStatements = version => axios.get(`/Meetings/statements/meeting_id/${meeting_id}/version/${version}`);
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(['transcript', version], () => getStatements(version), {
        retry: false,
    });

    return (
        <div className="min-h-screen flex flex-col space-y-10">
            <div className="flex-grow-0 flex justify-between items-start">
                <div>
                    <Link to={`/meetings/${meeting_id}`} title="Visit Meeting" className="text-gray-700 text-xl font-bold uppercase hover:text-light-blue-600">{title}</Link>
                    <p className="text-gray-500 text-sm font-semibold tracking-wide mt-1">
                        {
                            (!meeting.isLoading && !meeting.isError)
                            && `${dayjs(meeting?.data?.data?.payload.schedule_date).format('MMM DD, YYYY')} ${dayjs(meeting?.data?.data?.payload.schedule_date + ' ' + meeting?.data?.data?.payload.schedule_start).format('h:mm A')} - ${dayjs(meeting?.data?.data?.payload.schedule_date + ' ' + meeting?.data?.data?.payload.schedule_end).format('h:mm A')}`
                        }
                    </p>
                    <p className="text-sm text-gray-700 mt-10">Currently showing the <span className="font-semibold">{ version !== 'ORIGINAL' ? 'Edited/Current' : 'Original'}</span> version of this Meeting's Transcript. <button className="font-semibold text-light-blue-400 hover:text-light-blue-500" onClick={() => { setVersion(version === 'ORIGINAL' ? 'EDITED' : 'ORIGINAL'); refetch() }} title={`Click here to show the ${version === 'ORIGINAL' ? 'Edited/Current' : 'Original'} version.`}>Click here to show the {version === 'ORIGINAL' ? 'Edited/Current' : 'Original'} version.</button></p>
                </div>

                {
                    isLoading || isError || response.data.payload.length < 1
                        ? <button className="pl-2 pr-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded cursor-not-allowed flex items-center opacity-50">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            Download
                        </button>
                        : <PDFDownloadLink
                            document={<TranscriptionDocument title={pdfTitle} statements={response.data.payload} />}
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
                isLoading
                    ? <div className="bg-white shadow rounded text-gray-600 text-sm p-5 flex-grow">Loading...</div>
                    : isError || response.data.payload.length < 1
                        ? <div className="bg-white shadow rounded text-gray-600 text-sm p-5">No results found.</div>
                        : <PDFViewer className="flex-grow">
                            <TranscriptionDocument title={pdfTitle} statements={response.data.payload} />
                        </PDFViewer>
            }

        </div>
    );

};

export default Transcript;