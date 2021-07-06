import { useState } from 'react';
import { useMutation } from 'react-query';
import TextareaAutosize from 'react-autosize-textarea';
import { useInput } from '../../hooks/input-hook';
import CheckIcon from '../partials/icons/Check';
import XIcon from '../partials/icons/X';
import PencilIcon from '../partials/icons/Pencil';
import TrashIcon from '../partials/icons/Trash';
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
                                            <CheckIcon className="h-4 w-4 mr-1"/>
                                            <span>Save</span>
                                        </button>
                                    }

                                    <button className="p-1 flex uppercase font-semibold bg-white text-gray-500 hover:text-gray-900 focus:outline-none" onClick={cancelEditing}>
                                        <XIcon className="h-4 w-4 mr-1"/>
                                        <span>Cancel</span>
                                    </button>
                                </>
                                : <>
                                    <button className="p-1 flex uppercase font-semibold bg-white text-gray-500 hover:text-red-500 focus:outline-none" onClick={() => deleteTranscription.mutate({ statement_id: id })}>
                                        <TrashIcon className="h-4 w-4 mr-1"/>
                                        <span>Delete</span>
                                    </button>
                                    <button className="p-1 flex uppercase font-semibold bg-white text-gray-500 hover:text-blue-500 focus:outline-none" onClick={startEditing}>
                                        <PencilIcon className="h-4 w-4 mr-1"/>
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