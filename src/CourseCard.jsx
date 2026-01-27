import React, { Component } from 'react';
import './CourseCard.css';
class CourseCard extends Component {
    render() {
        const { data } = this.props;
        const BASEURL = import.meta.env.BASE_URL;
        return (
            <div className='coursecard'>
                <img src={BASEURL + data.img}></img>
                <h3>{data.name}</h3>
                <p>
                    <span>DURATION:</span>
                    <span> {data.duration} | </span>
                </p>
                 <p>
                    <span>COURSE FEE:</span>
                    <span> {data.price}</span>
                </p>

            </div>
        );
    }
}

export default CourseCard;