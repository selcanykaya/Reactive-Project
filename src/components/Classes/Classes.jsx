import React, { useState } from 'react';
import ClassButtons from './ClassButtons';
import ClassContent from './ClassContent';

const Classes = () => {
  const [activeClass, setActiveClass] = useState('yoga');

  const classesData = {
    yoga: {
      title: 'Why Choose Yoga?',
      description: 'Yoga is one of the most effective practices for increasing flexibility, breath control, focus, and mental balance. It helps reduce daily stress, strengthens muscle groups, and promotes deep mental relaxation.',
      scheduleTitle: 'Yoga Class Schedule',
      schedules: [
        'Saturday-Sunday: 8:00am - 10:00am',
        'Monday-Tuesday: 10:00am - 12:00pm',
        'Wednesday-Friday: 3:00pm - 6:00pm'
      ],
      image: '/images/yoga.jpg'
    },
    group: {
      title: 'Why choose Group Training?',
      description: 'Fun and engaging group classes that boost motivation. Ideal for fitness enthusiasts who want to reach their goals together. Dynamic music and high-energy exercises help you push your limits.',
      scheduleTitle: 'Group Training Schedule',
      schedules: [
        'Weekdays: 6:00pm - 8:00pm',
        'Saturday: 4:00pm - 6:00pm'
      ],
      image: '/images/group.webp'
    },
    solo: {
      title: 'Why choose Solo Training?',
      description: 'Personalized solo programs designed for those who prefer to progress at their own pace. With the guidance of a professional trainer, you can follow a customized plan tailored to your individual fitness goals for maximum results.',
      scheduleTitle: 'Solo Training Schedule',
      schedules: [
        'By Appointment: 09:00am - 8:00pm',
        'Saturday: 4:00pm - 6:00pm'
      ],
      image: '/images/solo.jpg'
    },
    stretching: {
      title: 'Why choose Stretching?',
      description: 'Improve flexibility, reduce muscle tension, and lower the risk of injury by joining our professionally guided stretching sessions. Perfect for enhancing mobility and physical comfort.',
      scheduleTitle: 'Stretching Schedule',
      schedules: [
        'Monday-Tuesday: 8:00am - 10:00am'
      ],
      image: '/images/stret.webp'
    }
  };

  return (
    <section className="our-classes" id="classes">
      <div className="container">
        <h2 className="section-title">OUR CLASSES</h2>
        <p className="section-description">
          Our training programs, designed by expert instructors, support both your physical
          development and mental balance. Start your journey by choosing the class that best
          fits your goals.
        </p>

        <ClassButtons
          activeClass={activeClass}
          onClassChange={setActiveClass}
        />

        <ClassContent
          classData={classesData[activeClass]}
        />
      </div>
    </section>
  );
};

export default Classes;
