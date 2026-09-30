
import { useEffect, useState, useRef } from 'react'
import { db, collection, onSnapshot, query, where, orderBy } from '../firebase/config'

export const useCollection = (collectionName, _queryPassed, _orderBy) => {
    const[documents, setDocuments] = useState(null)
    const[error, setError] = useState(null)

    // if we don't use a ref ---> infinite loop in useEffect
    // _query is an array and it is "different" on every function call
    const queryPassed = useRef(_queryPassed).current
    const orderByPassed = useRef(_orderBy).current


    useEffect(() => {

        let ref = collection(db, collectionName)

        if(queryPassed) {
            ref = query(ref, where(...queryPassed))
        }

        if(orderByPassed) {
            ref = query(ref, orderBy(...orderByPassed))
        }

        const unsub = onSnapshot(ref, (snapshot) => {
            let result = []

            snapshot.docs.forEach((doc) => {
                result.push({...doc.data(), id: doc.id})
            })

            // update state
            setDocuments(result)
            setError(null)
        }, (error) => {
            console.log(error)
            setError('could not fetch the data')
        })

        return () => unsub()
    }, [collectionName, queryPassed, orderByPassed])

    return {documents, error}
}