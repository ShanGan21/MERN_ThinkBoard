import React from 'react'
import Navbar from '../Components/Navbar'
import RateLimitedUI from '../Components/RateLimited'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

import NoteCard from '../Components/Notecard'
import NotesNotFound from '../Components/NotesNotFound'

const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(false)
  
  useEffect(() => {
    axios.get('http://localhost:5001/api/notes')
      .then(response => {
        console.log('Notes fetched successfully:', response.data)
        setNotes(response.data)
        setIsRateLimited(false)
      })
      .catch(error => {
        console.log('Error fetching notes:', error)
        if(error.response.status === 429) {
          setIsRateLimited(true)
          toast.error('Rate limit exceeded, please try again later')
          } 
          else
          {  
            toast.error('Error fetching notes:', error.response.data.message)
            setIsRateLimited(false)
            
          }
         
      })
      .finally(() => {
        setIsRateLimited(false)
      })
      
  }, [])
  return (
    <div>HomePage
      <Navbar />
      {isRateLimited && <RateLimitedUI /> }
      <div className="max-w-7xl mx-auto p-4 mt-6">
        {loading && <div className="text-center text-primary py-10">Loading notes...</div>}

        
        {notes.length === 0 && !isRateLimited && <NotesNotFound />}
        {notes.length > 0 && !isRateLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} setNotes={setNotes} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default HomePage