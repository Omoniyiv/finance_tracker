

import { useReducer, useEffect, useState } from 'react'
import { db, timestamp, collection, addDoc, deleteDoc, doc } from '../firebase/config'


let initialState = {
    document: null,
    isPending: false,
    error: null,
    success: null
}

const firestoreReducer = (state, action) => {

    switch (action.type) {
        
        case 'IS_PENDING':
            return{...state, isPending: true, document: null, success: false, error: null}

        case 'ADDED_DOCUMENT':
            return {...state, isPending: false, document: action.payload, success: true, error: null }

        case 'ERROR':
            return{...state, isPending: false, document: null, success: false, error: action.payload }
        case 'DELETED_DOCUMENT':
            return {...state, isPending: false, document: action.payload, success: true, error: null}
        default:
            return state
    }
}

export const useFirestore = (collectionName) => {
    const [response, dispatch] = useReducer(firestoreReducer, initialState);
    const[isCancelled, setIsCancelled] = useState(false);


    // collection ref
    const ref = collection(db, collectionName)

    // only dispatch if not cancelled
    // const dispatchIfNotCancelled = (action) => {

    //     if(!isCancelled) {
    //         dispatch(action)
    //     }
    // }

    const dispatchIfNotCancelled = (action) => {
        console.log('dispatchIfNotCancelled called:', action)
        console.log('isCancelled:', isCancelled)

        if (!isCancelled) {
            console.log('DISPATCHING:', action)
            dispatch(action)
        }
    }

    // add a document
    const addDocument = async (doc) =>  {
        dispatch({ type: 'IS_PENDING' })

        try {
            const  createdAt = timestamp.fromDate(new Date())
            const addedDoc = await addDoc(ref, {...doc, createdAt})
            console.log('addedDocu: ', addedDoc)
            dispatchIfNotCancelled({ type: 'ADDED_DOCUMENT', payload: addedDoc})

        }
        catch(err){
            dispatchIfNotCancelled({ type: 'ERROR', payload: err.message })
        }
    }

    // delete a document
    const deleteDocument = async(id) => {

        dispatch({ type: 'IS_PENDING' })

        try {
            const deletedDoc = await deleteDoc(doc(ref, id))
            console.log('deletedDocu: ', deletedDoc)
            dispatchIfNotCancelled({ type: 'DELETED_DOCUMENT', payload: deletedDoc})
        }
        catch(err) {
            dispatchIfNotCancelled({ type: 'ERROR', payload: 'could not delete' })
        }
    }

    //cleanup function
    useEffect(() => {
        return () => setIsCancelled(true)
    }, [])

    return {addDocument, deleteDocument, response}
}