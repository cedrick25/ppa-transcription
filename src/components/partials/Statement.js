import { useState } from 'react';
import { useMutation } from 'react-query';
import TextareaAutosize from 'react-autosize-textarea';
import { useInput } from '../../hooks/input-hook';
import axios from 'axios';
import classnames from 'classnames';

const Statement = ({
    id,
    statement,
    person,
    timeStamp,
    editable = false,
    onDelete = null,
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const { value, bind, setValue } = useInput(statement);
    const [previousValue, setPreviousValue] = useState(statement);

    const startEditing = () => {
        setPreviousValue(value);
        setIsEditing(true);
    };

    const cancelEditing = () => {
        setValue(previousValue);
        setIsEditing(false);
    };

    const updateTranscription = useMutation(data => axios.post(`/Meetings/updateTranscription`, data), {
        onSuccess: () => {
            setValue(value.trim());
            setIsEditing(false);
        },
        onError: cancelEditing,
    });
    
    const deleteTranscription = useMutation(data => axios.post(`/Meetings/deleteTranscription`, data), {
        onSuccess: onDelete,
    });

    return (
        <div className="flex flex-col space-y-1 border-b border-cool-gray-100 p-3 text-sm last:border-b-0 bg-white shadow first:rounded-t-md last:rounded-b-md">
            <div className="w-full relative">
                <TextareaAutosize
                    // contentEditable={isEditing} 
                    spellCheck="false"
                    className={classnames('bg-white w-full px-2 py-1 border-2 mt-2 border-white rounded', {
                        'border-cool-gray-300': isEditing,
                        'border-red-400 focus:outline-none': value.trim() === '',
                    })}
                    disabled={!isEditing}
                    {...bind}
                >
                    {value}
                </TextareaAutosize >
                {
                    editable &&
                    <div className="flex space-x-2 text-xs absolute -top-1 right-2">
                        {
                            isEditing
                                ? <>
                                    {
                                        value.trim() !== ''
                                        && <button className="p-1 flex uppercase font-semibold bg-white text-gray-500 hover:text-emerald-500 focus:outline-none" onClick={() => updateTranscription.mutate({ statement_id: id, transcription: value.trim() })} >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                            <span>Save</span>
                                        </button>
                                    }

                                    <button className="p-1 flex uppercase font-semibold bg-white text-gray-500 hover:text-gray-900 focus:outline-none" onClick={cancelEditing}>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                        </svg>
                                        <span>Cancel</span>
                                    </button>
                                </>
                                : <>
                                    <button className="p-1 flex uppercase font-semibold bg-white text-gray-500 hover:text-red-500 focus:outline-none" onClick={() => deleteTranscription.mutate({ statement_id: id })}>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                        </svg>
                                        <span>Delete</span>
                                    </button>
                                    <button className="p-1 flex uppercase font-semibold bg-white text-gray-500 hover:text-blue-500 focus:outline-none" onClick={startEditing}>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                                        </svg>
                                        <span>Edit</span>
                                    </button>
                                </>
                        }



                    </div>
                }
            </div>

            <div className="flex text-xs justify-end">
                <span className="font-semibold capitalize text-cool-gray-500">{person}</span>
                <span className="ml-3 text-gray-400">{timeStamp}</span>
            </div>
        </div>

    );
};

export default Statement;