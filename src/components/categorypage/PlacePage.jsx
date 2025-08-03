import React from 'react'
import { useParams } from 'react-router-dom';
import Header from '../home/Header';
import Footer from '../home/Footer';

const PlacePage = () => {
  const { mekanName } = useParams();
  return (
    <>
    <Header/>
    <div className='placepage'>
      <div className="mx-4">
        <div className="row ">
        <h1 className='my-3 my-xl-4 mb-0 mb-sm-2 mb-md-3 mb-xl-4'>{mekanName}</h1>
        <div className="card-container ">
          <div className="card" >
            <img  src="https://imgs.search.brave.com/9Ek4czSfwStFOIpxehBdwEf6SVNUS79p7io1CVnn0ig/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sb2dv/d2lrLmNvbS9jb250/ZW50L3VwbG9hZHMv/aW1hZ2VzL3RfNDI5/X21hZG8uanBn" className="card-img-top" alt="..." loading='lazy'/>
            <div className="card-body ">
              <h5 className="card-title">Mado</h5>
              <p className='location mb-0'><i className="fa-solid fa-location-dot me-1"></i> Baku, Azerbaijan</p>
              <p className="categorytag mb-0 mt-2">Restoran</p>
            </div>
          </div>
        </div>
        <div className="card-container ">
          <div className="card" >
            <img  src="https://imgs.search.brave.com/KiiByF1YaOMpZ46HvjD7nzgGbQe_qGB9rbEwZYb8mmg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/bG9nb2pveS5jb20v/d3AtY29udGVudC91/cGxvYWRzLzIwMTgv/MDUvMTUxNTAyMTgv/OTYzLTc2OHg1OTEu/cG5n" className="card-img-top" alt="..." loading='lazy'/>
            <div className="card-body">
              <h5 className="card-title">Mexican</h5>
              <p className='location mb-0'><i className="fa-solid fa-location-dot me-1"></i> Baku, Azerbaijan</p>
              <p className="categorytag mb-0 mt-2">Restoran</p>
            </div>
          </div>
        </div>
        <div className="card-container ">
          <div className="card" >
            <img  src="https://imgs.search.brave.com/Qhc4d4PfbI-cLI3npGR5Z7G84gK_kd-_wwfebcfhApE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/aGFwcHlncm91cC5j/b20udHIvdXBsb2Fk/cy9zb3VyY2UvMjAy/Mi8wNi9ob21lLWhh/cHB5LTM3LnBuZw" className="card-img-top" alt="..." loading='lazy'/>
            <div className="card-body">
              <h5 className="card-title">Happy Moons</h5>
              <p className='location mb-0'><i className="fa-solid fa-location-dot me-1"></i> Baku, Azerbaijan</p>
              <p className="categorytag mb-0 mt-2">Restoran</p>
            </div>
          </div>
        </div>
        <div className="card-container ">
          <div className="card" >
            <img  src="https://imgs.search.brave.com/c1nUKrVb8HdaW9UJRqotVPBqXNpuYN7OcHGM9KiJVQg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cHJvZC53ZWJzaXRl/LWZpbGVzLmNvbS82/MDQxNGIyMWYxZmZj/ZGJiMGQ1YWQ2ODgv/NjZhZDI4YWEzMWVm/NzExNmNiM2M0MmIy/X0FEXzRuWGRTZlo4/VHNMbzZaa0Ywc0hB/TjhhckVyS0Q3X2hm/bHh1akZiRzlhOVVD/SzFrcVFSRUhJZnRT/U0ZlMjFlQTJJUmgw/dGw5TG05akx1QkFz/S3ROOTlFMjVuODBG/anV6em55ZmdvM2tB/bnljOTBZNnZBdDFn/b3VXNjVmZDJsdmhQ/UHRLcjVPN2pVbVpU/OXRuVEtvbS0xOU9T/eE15MmMucG5n" className="card-img-top" alt="..." loading='lazy'/>
            <div className="card-body">
              <h5 className="card-title">Denny</h5>
              <p className='location mb-0'><i className="fa-solid fa-location-dot me-1"></i> Baku, Azerbaijan</p>
              <p className="categorytag mb-0 mt-2">Restoran</p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
    <Footer/>
    </>
  )
}

export default PlacePage