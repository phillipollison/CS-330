# CS 330 · Interactive graphics

| 3D workstation | Butterfly Break |
|:---:|:---:|
| [![Explore in 3D](https://raw.githubusercontent.com/phillipollison/CS-330/main/docs/workstation.png)](https://phillipollison.github.io/CS-330/?workstation) | [![Run animation](https://raw.githubusercontent.com/phillipollison/CS-330/main/docs/butterfly.png)](https://phillipollison.github.io/CS-330/?butterfly) |
| [![Explore in 3D](https://raw.githubusercontent.com/phillipollison/CS-330/main/docs/workstation.svg)](https://phillipollison.github.io/CS-330/?workstation) | [![Run animation](https://raw.githubusercontent.com/phillipollison/CS-330/main/docs/butterfly.svg)](https://phillipollison.github.io/CS-330/?butterfly) |

These browser adaptations run without installation. The original C++ projects and design notes are linked below.

**Technical review:** [Engineering notes and source map](docs/ENGINEERING_NOTES.md) · [Browser implementation](docs/index.html). The interactive web adaptations are distinct from the original native C++/OpenGL projects.

## A workstation at night

I built a 3D version of the desk where I study and write code. The scene uses C++ and OpenGL. A warm desk lamp and a cool laptop screen light the workspace, and the viewer can move around the room to inspect the objects.

- [Download the 3D scene and source code](CS330_Final_Project_Workstation_.zip)
- [Read my design decisions](CS330_Final_Project_Design_Decisions.docx)

## How do I approach designing software?

I start by deciding what someone should notice first. For this scene, I wanted the laptop to draw the eye while the rest of the desk felt like a place I actually use. I built the larger shapes first, then used the laptop as a reference to resize the mug and earbuds. Getting those proportions right taught me how much one small object can affect the scale of an entire room.

I also learned to decide where detail was worth the extra work. I used a texture for the keyboard so the letters and symbols would be visible without modeling every key. In future projects, I plan to sketch the main layout, test it from the user's point of view, and spend time on the details that help someone use or understand it.

## How do I approach developing programs?

Early in the milestones, I focused on getting individual shapes in place. As the desk filled up, I separated the drawing code into functions like `DrawLaptop()` and `DrawLamp()`. I also moved texture loading and material setup into preparation functions so the program could reuse those resources each frame.

The lamp taught me to check my assumptions when something looked off. I checked where the cylinder and cone began and ended in their local coordinates, then adjusted the rod and shade to overlap slightly so there was no visible gap. By the final milestone, I had a more reliable way to debug a scene. I could isolate one object, change a transform, and inspect the result from several angles before moving on.

## How can computer science help me reach my goals?

In future courses, I can use small visual experiments to check my understanding of the math. Switching between perspective and orthographic views while keeping the camera still helped me see exactly how projection changes the apparent size of distant objects. I can use that same approach to test one variable at a time in a simulation.

Professionally, I want to build software that helps people interpret information. If I were building an analytics dashboard, I would use the same judgment I used when lighting the desk. I would decide which comparison matters most, use contrast to bring it forward, and check that the supporting details are still easy to read.

## Butterfly Break | 2D collision animation

Ten circles launch at random angles and bounce around a butterfly made of colored bricks. Each dot on a brick represents one remaining hit. When two circles collide, they exchange velocity along the line of impact and both change color.

- [Download the Visual Studio project, C++ source, and Windows executable](Butterfly-Break/8-2_Assignment.zip)
- [Read the animation design explanation](Butterfly-Break/Butterfly%20Break.docx)

Extract the ZIP and open `8-2_Assignment/Release/Butterfly.exe` on Windows. Press **Space** to pause or resume, **R** to restart, or **Esc** to exit.
