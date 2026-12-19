# DCC-AI-Favor-Hook
This Foundry VTT module automatically applies the AI Favor component of an Achievement reward to characters when a new achievement is applied to a character sheet.

To use this module, you simply need to enable it for your Dungeon Crawler Carl world, and then create Achievement-type items where there is text in the Rewards section declaring that some number of AI Favor points are to be gained. For example, like this:

<img width="605" height="772" alt="image" src="https://github.com/user-attachments/assets/215c3f5d-b0c6-4574-8084-fc7417938056" />

This module runs in the background and will notice when an achievement is added to a crawler character sheet. If that achievement has text declaring that some number of AI Favor points are to be gained, it will automatically add those points to the selected character and announce this in the chat like this:

<img width="338" height="115" alt="image" src="https://github.com/user-attachments/assets/0f669441-fccd-4323-93e5-33ece6fb3250" />

