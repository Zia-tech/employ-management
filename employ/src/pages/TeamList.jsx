import { useEffect, useState } from "react"; 
import axios from "axios"; 

export default function TeamList() { 
  const [members, setMembers] = useState([]); // Renamed to plural for clarity
  const [loading, setLoading] = useState(true); 

  useEffect(() => { 
    const fetchMembers = async () => { 
      try { 
        setLoading(true); 
        const response = await axios.get("https://dummyjson.com/users"); 
        setMembers(response.data.users); // FIXED: Access the users array
      } catch (error) { 
        console.error("Error fetching data:", error); 
      } finally { 
        setLoading(false); 
      } 
    }; 
    fetchMembers(); 
  }, []); 

  if (loading) return <p className="text-center p-6">Loading team...</p>;

  return ( 
    <section id="teamlist" className="p-6 bg-gray-100 min-h-screen"> 
      <h2 className="text-3xl font-bold text-blue-950 mb-6">Our Team</h2> 
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6"> 
        {members.map((member) => ( 
          <div key={member.id} className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition"> 
            <img src={member.image} alt={member.firstName} className="w-20 h-20 rounded-full mx-auto mb-4" /> 
            <h3 className="text-xl font-semibold text-center text-blue-950"> 
              {member.firstName} {member.lastName} 
            </h3> 
            {/* FIXED: Changed user.email to member.email */}
            <p className="text-center text-black">{member.email}</p> 
          </div> 
        ))} 
      </div> 
    </section> 
  ); 
}
