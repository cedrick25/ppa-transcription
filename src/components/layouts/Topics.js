import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation } from 'react-query';
import { Link } from 'react-router-dom';
import axios from 'axios';
import PlusIcon from '../partials/icons/Plus';
import PencilAltIcon from '../partials/icons/PencilAlt';
import TrashIcon from '../partials/icons/Trash';
import Modal from '../partials/Modal';
import { alertIcon } from '../partials/Alert';

const Topics = () => {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [modalState, setModalState] = useState('CONFIRM');
    const [topicId, setTopicId] = useState('');
    const [errors, setErrors] = useState('');
    const { meeting_id } = useParams();

    const getTopics = () => axios.get(`/Topics/get/meeting_id/${meeting_id}`);

    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery('topics', getTopics, {
        retry: false,
        keepPreviousData: true,
        staleTime: 'Infinity',
    });

    const deleteTopic = useMutation(data => axios.post(`/Topics/delete`, data), {
        onSuccess: () => {
            setModalState('SUCCESS');
            refetch();
        },
        onError: error => {
            const { errors, message } = error.response.data;

            setModalState('ERROR');
            setErrors(errors
                ? Object.values(errors)
                : [message]
            );
        },
    });

    const states = {
        'CONFIRM': <>
            <div className="mx-auto mb-5 transform scale-150">
                {alertIcon('warning')}
            </div>
            <div className="text-center">
                <div className="text-3xl font-semibold">Are you sure?</div>
                <div className="mt-3">Are you sure you want to delete this Topic?</div>
            </div>
            <div className="flex justify-center space-x-5 mt-8">
                <button onClick={() => deleteTopic.mutate({ topic_id: topicId })} className="px-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none">Delete</button>
                <button onClick={() => setIsModalVisible(false)} className="px-4 py-2 text-sm font-medium text-white shadow bg-gray-500 focus:outline-none focus:ring rounded hover:bg-gray-600 hover:shadow-none">Cancel</button>
            </div>
        </>,
        'ERROR': <>
            <div className="mx-auto mb-5 transform scale-150">
                {alertIcon('error')}
            </div>
            <div className="text-center">
                <div className="text-3xl font-semibold">Error</div>
                <div className="mt-3">
                    {
                        errors instanceof Array
                            ? errors.map(m => <p>{m}</p>)
                            : errors
                    }
                </div>
            </div>
            <button onClick={() => setIsModalVisible(false)} className="mx-auto mt-8 px-7 py-2 text-sm font-medium text-white shadow bg-gray-500 focus:outline-none focus:ring rounded hover:bg-gray-600 hover:shadow-none">Cancel</button>
        </>,
        'SUCCESS': <>
            <div className="mx-auto mb-5 transform scale-150">
                {alertIcon('success')}
            </div>
            <div className="text-center">
                <div className="text-3xl font-semibold">Success!</div>
                <div className="mt-3">Topic Deleted.</div>
            </div>
            <button onClick={() => setIsModalVisible(false)} className="mx-auto mt-8 px-7 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none">OK</button>
        </>,
    };

    const showConfirmation = topicId => {
        setTopicId(topicId);
        setModalState('CONFIRM');

        setIsModalVisible(true);
    };

    return (
        <div className="my-3">
            <div className="flex justify-between py-5">
                <p className="font-semibold text-gray-500">Topics</p>
                <Link to={`/meetings/${meeting_id}/topics/create`} className="pl-1 pr-3 py-1 text-xs font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none flex items-center">
                    <PlusIcon className="h-4 w-4 mr-1" />
                    Add New
                </Link>
            </div>

            {
                isLoading
                    ? <div className="bg-white shadow rounded-md text-gray-600 text-sm p-5">Loading...</div>
                    : isError
                        ? <div className="bg-white shadow rounded-md text-gray-600 text-sm p-5">No results found.</div>
                        : response.data.payload.length > 0
                            ? (
                                <>
                                    <div className="w-full">
                                        <table className="text-gray-600 w-full text-left bg-white shadow rounded-md text-sm">
                                            <tbody>
                                                {
                                                    response.data.payload.map(topic => {
                                                        const {
                                                            topic_id,
                                                            subject_matter,
                                                        } = topic;

                                                        return (
                                                            <tr key={topic_id} className="border-b border-gray-100 last:border-0">
                                                                <td className="px-6 py-3 font-semibold">{subject_matter}</td>
                                                                <td className="px-6 py-3">
                                                                    <div className="flex space-x-3 justify-end items-middle">
                                                                        <Link to={`/meetings/${meeting_id}/topics/update/${topic_id}`} className="p-1 flex items-center uppercase font-semibold bg-white text-light-blue-400 hover:text-light-blue-600 focus:outline-none">
                                                                            <PencilAltIcon className="h-4 w-4 mr-1" />
                                                                            <small>Edit</small>
                                                                        </Link>
                                                                        <button onClick={() => showConfirmation(topic_id)} className="p-1 flex items-center uppercase font-semibold bg-white text-red-400 hover:text-red-600 focus:outline-none">
                                                                            <TrashIcon className="h-4 w-4 mr-1" />
                                                                            <small>Delete</small>
                                                                        </button>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        );
                                                    })
                                                }
                                            </tbody>
                                        </table>
                                    </div>
                                </>
                            )
                            : <div className="bg-white shadow rounded text-gray-600 text-sm p-5">No results found.</div>
            }
            <Modal visible={isModalVisible} onClose={() => setIsModalVisible(false)} title="">
                <div className="flex flex-col w-full pt-3">
                    {states[modalState]}
                </div>
            </Modal>
        </div >
    );
};

export default Topics;