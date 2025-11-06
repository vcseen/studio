import type { User, Chat, Message } from './types';
import { PlaceHolderImages } from './placeholder-images';

const users: User[] = [
  { id: 'user1', name: 'You', avatar: PlaceHolderImages.find(img => img.id === 'avatar1')?.imageUrl!, isOnline: true },
  { id: 'user2', name: 'Alice', avatar: PlaceHolderImages.find(img => img.id === 'avatar2')?.imageUrl!, isOnline: true },
  { id: 'user3', name: 'Bob', avatar: PlaceHolderImages.find(img => img.id === 'avatar3')?.imageUrl!, isOnline: false },
  { id: 'user4', name: 'Charlie', avatar: PlaceHolderImages.find(img => img.id === 'avatar4')?.imageUrl!, isOnline: true },
  { id: 'user5', name: 'Diana', avatar: PlaceHolderImages.find(img => img.id === 'avatar5')?.imageUrl!, isOnline: false },
  { id: 'user6', name: 'Eve', avatar: PlaceHolderImages.find(img => img.id === 'avatar6')?.imageUrl!, isOnline: true },
];

const getUserById = (id: string) => users.find(u => u.id === id)!;

const messages: Message[] = [
  // Chat 1: You and Alice
  { id: 'm1', sender: getUserById('user2'), content: 'Hey, how is it going?', timestamp: new Date(Date.now() - 1000 * 60 * 50).toISOString(), type: 'text' },
  { id: 'm2', sender: getUserById('user1'), content: 'Pretty good! Just testing this offline chat app.', timestamp: new Date(Date.now() - 1000 * 60 * 48).toISOString(), type: 'text' },
  { id: 'm3', sender: getUserById('user2'), content: 'Looks amazing! The UI is so slick.', timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(), type: 'text' },
  { id: 'm4', sender: getUserById('user2'), content: 'And it works without internet? That\'s magic.', timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(), type: 'text' },
  { id: 'm5', sender: getUserById('user1'), content: 'Yep, using Wi-Fi Direct. It\'s pretty cool.', timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), type: 'text' },

  // Chat 2: Group Chat
  { id: 'm6', sender: getUserById('user3'), content: 'Hello everyone! Is the project plan ready?', timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), type: 'text' },
  { id: 'm7', sender: getUserById('user4'), content: 'Almost, I am adding the final touches.', timestamp: new Date(Date.now() - 1000 * 60 * 110).toISOString(), type: 'text' },
  { id: 'm8', sender: getUserById('user1'), content: 'Great, let me know if you need help with the presentation slides.', timestamp: new Date(Date.now() - 1000 * 60 * 105).toISOString(), type: 'text' },
  { id: 'm9', sender: getUserById('user3'), content: 'Thanks! I might need a hand with the design.', timestamp: new Date(Date.now() - 1000 * 60 * 100).toISOString(), type: 'text' },
  { id: 'm10', sender: getUserById('user4'), content: 'I\'ll send the draft in an hour.', timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(), type: 'text' },

  // Chat 3: You and Bob
  { id: 'm11', sender: getUserById('user3'), content: 'Lunch today?', timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(), type: 'text' },
  { id: 'm12', sender: getUserById('user1'), content: 'Sorry, can\'t make it. Have a deadline.', timestamp: new Date(Date.now() - 1000 * 60 * 170).toISOString(), type: 'text' },
  { id: 'm13', sender: getUserById('user3'), content: 'No worries, another time!', timestamp: new Date(Date.now() - 1000 * 60 * 165).toISOString(), type: 'text' },
  
  // Chat 4: You and Charlie
  { id: 'm14', sender: getUserById('user4'), content: 'Can you share the files for the NeerLink project?', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), type: 'text' },
  { id: 'm15', sender: getUserById('user1'), content: 'Sure, sending them now.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 23).toISOString(), type: 'text' },
];

export const chats: Chat[] = [
  {
    id: 'chat1',
    type: 'direct',
    users: [getUserById('user1'), getUserById('user2')],
    messages: [messages[0], messages[1], messages[2], messages[3], messages[4]],
  },
  {
    id: 'chat2',
    type: 'group',
    name: 'Project Team',
    users: [getUserById('user1'), getUserById('user3'), getUserById('user4')],
    messages: [messages[5], messages[6], messages[7], messages[8], messages[9]],
  },
  {
    id: 'chat3',
    type: 'direct',
    users: [getUserById('user1'), getUserById('user3')],
    messages: [messages[10], messages[11], messages[12]],
  },
  {
    id: 'chat4',
    type: 'direct',
    users: [getUserById('user1'), getUserById('user4')],
    messages: [messages[13], messages[14]],
    unreadCount: 2,
  },
  {
    id: 'chat5',
    type: 'direct',
    users: [getUserById('user1'), getUserById('user5')],
    messages: [{ id: 'm16', sender: getUserById('user5'), content: 'Are you free to talk?', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), type: 'text' }],
  },
  {
    id: 'chat6',
    type: 'group',
    name: 'Weekend Plans',
    users: [getUserById('user1'), getUserById('user2'), getUserById('user5'), getUserById('user6')],
    messages: [{ id: 'm17', sender: getUserById('user6'), content: 'Anyone up for hiking this weekend?', timestamp: new Date(Date.now() - 1000 * 60 * 3).toISOString(), type: 'text' }],
  },
];

export function getChatById(id: string): Chat | undefined {
  return chats.find(c => c.id === id);
}
