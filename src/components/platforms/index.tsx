import { Message, Person, ChatType, AppearanceSettings } from "@/types/chat";
import { ArrowLeft, Phone, Video, MoreVertical, Plus, Camera, Mic, Smile, Users, ChevronLeft, Send, Image, Sticker, AtSign, Hash, Search, Inbox, Gift, Heart, ThumbsUp } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export interface PlatformChatProps {
  messages: Message[];
  people: Person[];
  activePerson: Person | null;
  chatType: ChatType;
  appearance: AppearanceSettings;
}

// Shared helper
const getSenderName = (senderId: string, people: Person[]) => {
  return people.find(p => p.id === senderId)?.name || 'Unknown';
};

const getSenderAvatar = (senderId: string, people: Person[]) => {
  return people.find(p => p.id === senderId)?.avatar;
};

const formatTime = (date: Date, use24Hour: boolean) => {
  const d = date instanceof Date ? date : new Date(date);
  return format(d, use24Hour ? 'HH:mm' : 'h:mm a');
};

// Avatar component
const Avatar = ({ person, size = 'md', className = '' }: { person?: Person | null; size?: 'sm' | 'md' | 'lg'; className?: string }) => {
  const sizeClasses = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-10 h-10 text-lg',
    lg: 'w-12 h-12 text-xl',
  };

  if (person?.avatar) {
    return <img src={person.avatar} alt={person.name} className={cn("rounded-full object-cover", sizeClasses[size], className)} />;
  }

  return (
    <div className={cn("rounded-full bg-[#6b7c85] flex items-center justify-center font-medium text-[#cfd8dc]", sizeClasses[size], className)}>
      {person?.name?.charAt(0) || 'U'}
    </div>
  );
};

// Get wallpaper style
const getWallpaperStyle = (appearance: AppearanceSettings) => {
  if (appearance.wallpaperUrl) {
    return {
      backgroundImage: `url(${appearance.wallpaperUrl})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    };
  }
  return {};
};

// WhatsApp
export function WhatsAppChat({ messages, people, activePerson, chatType, appearance }: PlatformChatProps) {
  const displayPerson = activePerson || people.find(p => p.id !== 'user');
  const today = new Date();
  const bgClass = appearance.darkMode ? 'bg-[#111b21]' : 'bg-[#efeae2]';
  const headerBg = appearance.darkMode ? 'bg-[#202c33]' : 'bg-[#008069]';
  const textColor = appearance.darkMode ? 'text-[#e9edef]' : 'text-white';
  const ownBubble = appearance.darkMode ? 'bg-[#005c4b]' : 'bg-[#d9fdd3]';
  const otherBubble = appearance.darkMode ? 'bg-[#202c33]' : 'bg-white';
  const ownText = appearance.darkMode ? 'text-[#e9edef]' : 'text-[#111b21]';

  return (
    <div className={cn("flex flex-col h-full", bgClass)}>
      <div className={cn("px-3 py-2 flex items-center gap-2", headerBg)}>
        <button className={cn("p-1.5", textColor)}><ArrowLeft className="w-5 h-5" /></button>
        {chatType === 'group' ? (
          <div className="w-10 h-10 rounded-full bg-[#6b7c85] flex items-center justify-center"><Users className="w-5 h-5 text-[#cfd8dc]" /></div>
        ) : (
          <Avatar person={displayPerson} className="bg-[#6b7c85]" />
        )}
        <div className="flex-1 ml-1">
          <h3 className={cn("font-medium text-base", textColor)}>{chatType === 'group' ? people.filter(p => p.id !== 'user').map(p => p.name).join(', ') : displayPerson?.name || 'Contact'}</h3>
          {appearance.showStatus && <p className="text-xs text-[#8696a0]">{chatType === 'group' ? `${people.length} participants` : displayPerson?.isOnline ? 'online' : 'last seen today'}</p>}
        </div>
        <div className="flex items-center gap-2">
          <button className={cn("p-2", textColor)}><Video className="w-5 h-5" /></button>
          <button className={cn("p-2", textColor)}><Phone className="w-5 h-5" /></button>
          <button className={cn("p-2", textColor)}><MoreVertical className="w-5 h-5" /></button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-1" style={{
        ...getWallpaperStyle(appearance),
        backgroundImage: appearance.wallpaperUrl ? `url(${appearance.wallpaperUrl})` : (appearance.darkMode ? `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23182229' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` : undefined),
        backgroundColor: appearance.darkMode ? '#0b141a' : '#efeae2'
      }}>
        {appearance.showTimestamps && (
          <div className="flex justify-center mb-2">
            <span className={cn("text-[11px] px-3 py-1 rounded-lg", appearance.darkMode ? "bg-[#182229] text-[#8696a0]" : "bg-white/80 text-[#54656f]")}>{format(today, 'MMMM d, yyyy').toUpperCase()}</span>
          </div>
        )}
        {messages.map((message) => (
          <div key={message.id} className={cn("flex flex-col", message.isOwn ? "items-end" : "items-start")}>
            <div className={cn("relative max-w-[85%] px-2 py-1.5 rounded-lg", message.isOwn ? cn(ownBubble, "rounded-tr-none") : cn(otherBubble, "rounded-tl-none"))} style={{ wordBreak: 'break-word' }}>
              {chatType === 'group' && !message.isOwn && <p className="text-[11px] font-medium text-[#06cf9c] mb-0.5">{getSenderName(message.senderId, people)}</p>}
              {message.image && <img src={message.image} alt="" className="max-w-full rounded-lg mb-1" />}
              <div className="flex items-end gap-1">
                <p className={cn("text-[14.2px] leading-[19px]", message.isOwn ? ownText : (appearance.darkMode ? 'text-[#e9edef]' : 'text-[#111b21]'), appearance.showTimestamps && "pr-12")}>{message.text}</p>
                {appearance.showTimestamps && <span className="absolute bottom-1 right-2 text-[11px] text-[#8696a0] flex items-center gap-0.5">{formatTime(message.timestamp, appearance.use24HourFormat ?? false)}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className={cn("p-2 flex items-center gap-2", appearance.darkMode ? "bg-[#202c33]" : "bg-[#f0f2f5]")}>
        <button className="p-2 text-[#8696a0]"><Smile className="w-6 h-6" /></button>
        <button className="p-2 text-[#8696a0]"><Plus className="w-6 h-6" /></button>
        <div className={cn("flex-1 rounded-lg px-3 py-2", appearance.darkMode ? "bg-[#2a3942]" : "bg-white")}><input type="text" placeholder="Type a message" className={cn("w-full bg-transparent text-[15px] outline-none", appearance.darkMode ? "text-[#e9edef] placeholder:text-[#8696a0]" : "text-[#111b21] placeholder:text-[#8696a0]")} readOnly /></div>
        <button className="p-2 text-[#8696a0]"><Camera className="w-6 h-6" /></button>
        <button className="w-10 h-10 bg-[#00a884] rounded-full flex items-center justify-center"><Mic className="w-5 h-5 text-[#111b21]" /></button>
      </div>
    </div>
  );
}

// iMessage
export function IMessageChat({ messages, people, activePerson, chatType, appearance }: PlatformChatProps) {
  const displayPerson = activePerson || people.find(p => p.id !== 'user');
  const bgColor = appearance.darkMode ? 'bg-[#1c1c1e]' : 'bg-white';
  const headerBg = appearance.darkMode ? 'bg-[#2c2c2e]' : 'bg-[#f6f6f6]';
  const textColor = appearance.darkMode ? 'text-white' : 'text-black';

  return (
    <div className={cn("flex flex-col h-full", bgColor)}>
      <div className={cn("px-3 py-2 flex items-center border-b", headerBg, appearance.darkMode ? "border-[#3a3a3c]" : "border-[#c6c6c8]")}>
        <button className="text-[#007aff] flex items-center gap-0.5"><ChevronLeft className="w-6 h-6" /><span className="text-[17px]">Back</span></button>
        <div className="flex-1 text-center">
          {displayPerson?.avatar ? (
            <img src={displayPerson.avatar} alt={displayPerson.name} className="w-10 h-10 rounded-full mx-auto object-cover" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gradient-to-b from-[#a0a0a0] to-[#7a7a7a] mx-auto flex items-center justify-center text-white text-lg font-medium">
              {chatType === 'group' ? <Users className="w-5 h-5" /> : displayPerson?.name.charAt(0) || 'U'}
            </div>
          )}
          {appearance.showStatus && <p className="text-[11px] text-[#8e8e93] mt-0.5">{chatType === 'group' ? `${people.length} people` : displayPerson?.name}</p>}
        </div>
        <button className="text-[#007aff]"><Video className="w-6 h-6" /></button>
      </div>
      <div className={cn("flex-1 overflow-y-auto p-3 space-y-1", bgColor)} style={getWallpaperStyle(appearance)}>
        {messages.map((message) => (
          <div key={message.id} className={cn("flex flex-col", message.isOwn ? "items-end" : "items-start")}>
            <div className={cn("max-w-[75%] px-3 py-2 rounded-[18px]", message.isOwn ? "bg-[#007aff] text-white rounded-br-[4px]" : appearance.darkMode ? "bg-[#3a3a3c] text-white rounded-bl-[4px]" : "bg-[#e9e9eb] text-black rounded-bl-[4px]")} style={{ wordBreak: 'break-word' }}>
              {chatType === 'group' && !message.isOwn && <p className="text-[11px] font-medium text-[#8e8e93] mb-0.5">{getSenderName(message.senderId, people)}</p>}
              {message.image && <img src={message.image} alt="" className="max-w-full rounded-lg mb-1" />}
              <p className="text-[17px] leading-[22px]">{message.text}</p>
            </div>
            {appearance.showTimestamps && <span className="text-[10px] text-[#8e8e93] mt-0.5 mx-2">{formatTime(message.timestamp, appearance.use24HourFormat ?? false)}</span>}
          </div>
        ))}
      </div>
      <div className={cn("border-t p-2 flex items-center gap-2", headerBg, appearance.darkMode ? "border-[#3a3a3c]" : "border-[#c6c6c8]")}>
        <button className="text-[#007aff]"><Plus className="w-7 h-7" /></button>
        <div className={cn("flex-1 rounded-full border px-4 py-2", appearance.darkMode ? "bg-[#3a3a3c] border-[#3a3a3c]" : "bg-white border-[#c6c6c8]")}><input type="text" placeholder="iMessage" className={cn("w-full bg-transparent text-[17px] outline-none", textColor)} readOnly /></div>
        <button className="text-[#007aff]"><Mic className="w-6 h-6" /></button>
      </div>
    </div>
  );
}

// Discord
export function DiscordChat({ messages, people, activePerson, chatType, appearance }: PlatformChatProps) {
  const displayPerson = activePerson || people.find(p => p.id !== 'user');
  const bgColor = appearance.darkMode ? 'bg-[#313338]' : 'bg-[#f2f3f5]';
  const headerBg = appearance.darkMode ? 'bg-[#313338]' : 'bg-[#f2f3f5]';
  const msgBg = appearance.darkMode ? 'hover:bg-[#2e3035]' : 'hover:bg-[#e3e5e8]';
  const textColor = appearance.darkMode ? 'text-white' : 'text-[#313338]';
  const subtextColor = appearance.darkMode ? 'text-[#dbdee1]' : 'text-[#5c5e66]';
  const iconColor = appearance.darkMode ? 'text-[#b5bac1]' : 'text-[#4e5058]';
  const inputBg = appearance.darkMode ? 'bg-[#383a40]' : 'bg-[#ebedef]';

  return (
    <div className={cn("flex flex-col h-full", bgColor)}>
      <div className={cn("px-4 py-3 flex items-center border-b shadow-sm", headerBg, appearance.darkMode ? "border-[#1e1f22]" : "border-[#e1e2e4]")}>
        {chatType === 'group' ? <Hash className={cn("w-6 h-6 mr-2", iconColor)} /> : <AtSign className={cn("w-6 h-6 mr-2", iconColor)} />}
        <h3 className={cn("font-semibold", textColor)}>{chatType === 'group' ? 'general' : displayPerson?.name}</h3>
        <div className="ml-auto flex items-center gap-4"><Search className={cn("w-5 h-5", iconColor)} /><Inbox className={cn("w-5 h-5", iconColor)} /></div>
      </div>
      <div className={cn("flex-1 overflow-y-auto p-4 space-y-4", bgColor)} style={getWallpaperStyle(appearance)}>
        {messages.map((message) => {
          const sender = people.find(p => p.id === message.senderId);
          const senderAvatar = getSenderAvatar(message.senderId, people);
          return (
            <div key={message.id} className={cn("flex gap-3 px-1 py-0.5 rounded", msgBg)}>
              {senderAvatar ? (
                <img src={senderAvatar} alt="" className="w-10 h-10 rounded-full flex-shrink-0 object-cover" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-[#5865f2] flex-shrink-0 flex items-center justify-center text-white font-medium">
                  {(message.isOwn ? 'Y' : sender?.name.charAt(0)) || 'U'}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2">
                  <span className={cn("font-medium", message.isOwn ? "text-[#57f287]" : "text-[#f47b67]")}>{message.isOwn ? 'You' : sender?.name}</span>
                  {appearance.showTimestamps && <span className={cn("text-[11px]", appearance.darkMode ? "text-[#949ba4]" : "text-[#5c5e66]")}>{format(message.timestamp instanceof Date ? message.timestamp : new Date(message.timestamp), appearance.use24HourFormat ? 'MM/dd/yyyy HH:mm' : 'MM/dd/yyyy h:mm a')}</span>}
                </div>
                {message.image && <img src={message.image} alt="" className="max-w-[200px] rounded-lg mt-1" />}
                <p className={cn("text-[15px] leading-[1.375rem] break-words", subtextColor)}>{message.text}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className={cn("p-4", bgColor)}>
        <div className={cn("rounded-lg flex items-center px-4 py-2.5", inputBg)}>
          <Plus className={cn("w-6 h-6 mr-3", iconColor)} />
          <input type="text" placeholder={`Message ${chatType === 'group' ? '#general' : displayPerson?.name}`} className={cn("flex-1 bg-transparent outline-none", textColor, appearance.darkMode ? "placeholder:text-[#6d6f78]" : "placeholder:text-[#5c5e66]")} readOnly />
          <div className="flex items-center gap-3"><Gift className={cn("w-6 h-6", iconColor)} /><Sticker className={cn("w-6 h-6", iconColor)} /><Smile className={cn("w-6 h-6", iconColor)} /></div>
        </div>
      </div>
    </div>
  );
}

// Instagram
export function InstagramChat({ messages, people, activePerson, chatType, appearance }: PlatformChatProps) {
  const displayPerson = activePerson || people.find(p => p.id !== 'user');
  const bgColor = appearance.darkMode ? 'bg-black' : 'bg-white';
  const textColor = appearance.darkMode ? 'text-white' : 'text-black';
  const subtextColor = appearance.darkMode ? 'text-[#a8a8a8]' : 'text-[#8e8e8e]';
  const otherBubble = appearance.darkMode ? 'bg-[#262626]' : 'bg-[#efefef]';

  return (
    <div className={cn("flex flex-col h-full", bgColor)}>
      <div className={cn("px-3 py-2 flex items-center", bgColor)}>
        <button className="p-1"><ArrowLeft className={cn("w-6 h-6", textColor)} /></button>
        <div className="ml-2 flex items-center gap-3 flex-1">
          {displayPerson?.avatar ? (
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#f09433] via-[#dc2743] to-[#bc1888] p-[2px]">
              <img src={displayPerson.avatar} alt="" className="w-full h-full rounded-full object-cover" />
            </div>
          ) : (
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#f09433] via-[#dc2743] to-[#bc1888] p-[2px]">
              <div className={cn("w-full h-full rounded-full flex items-center justify-center text-sm font-semibold", bgColor, textColor)}>
                {chatType === 'group' ? <Users className="w-4 h-4" /> : displayPerson?.name?.charAt(0)}
              </div>
            </div>
          )}
          <div>
            <p className={cn("font-semibold text-[15px]", textColor)}>{chatType === 'group' ? people.filter(p => p.id !== 'user').map(p => p.name).join(', ') : displayPerson?.name}</p>
            {appearance.showStatus && <p className={cn("text-xs", subtextColor)}>{displayPerson?.isOnline ? 'Active now' : 'Active 2h ago'}</p>}
          </div>
        </div>
        <div className="flex gap-5"><Phone className={cn("w-6 h-6", textColor)} /><Video className={cn("w-6 h-6", textColor)} /></div>
      </div>
      <div className={cn("flex-1 overflow-y-auto px-4 py-2 space-y-1", bgColor)} style={getWallpaperStyle(appearance)}>
        {messages.map((message) => (
          <div key={message.id} className={cn("flex flex-col mb-2", message.isOwn ? "items-end" : "items-start")}>
            <div className={cn("max-w-[75%] px-4 py-2.5 rounded-[22px]", message.isOwn ? "bg-[#3797f0] text-white" : cn(otherBubble, textColor))} style={{ wordBreak: 'break-word' }}>
              {message.image && <img src={message.image} alt="" className="max-w-full rounded-lg mb-1" />}
              <p className="text-[15px] leading-[20px]">{message.text}</p>
            </div>
            {appearance.showTimestamps && (
              <span className={cn("text-[11px] mt-1 px-1", subtextColor)}>
                {formatTime(message.timestamp, appearance.use24HourFormat ?? false)}
              </span>
            )}
          </div>
        ))}
      </div>
      <div className={cn("p-3", bgColor)}>
        <div className={cn("flex items-center gap-3 rounded-full border px-4 py-2.5", appearance.darkMode ? "border-[#363636]" : "border-[#dbdbdb]")}>
          <input type="text" placeholder="Message..." className={cn("flex-1 bg-transparent text-[15px] outline-none", textColor, "placeholder:text-[#a8a8a8]")} readOnly />
          <div className="flex gap-4">
            <Mic className={cn("w-6 h-6", textColor)} />
            <Image className={cn("w-6 h-6", textColor)} />
            <Heart className={cn("w-6 h-6", textColor)} />
          </div>
        </div>
      </div>
    </div>
  );
}

// Telegram
export function TelegramChat({ messages, people, activePerson, chatType, appearance }: PlatformChatProps) {
  const displayPerson = activePerson || people.find(p => p.id !== 'user');
  const today = new Date();

  return (
    <div className="flex flex-col h-full bg-[#0e1621]">
      <div className="bg-[#17212b] px-3 py-2 flex items-center">
        <button className="p-2"><ArrowLeft className="w-5 h-5 text-[#6ab2f2]" /></button>
        {displayPerson?.avatar ? (
          <img src={displayPerson.avatar} alt="" className="w-10 h-10 rounded-full ml-1 object-cover" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-[#5288c1] flex items-center justify-center text-white font-medium ml-1">
            {chatType === 'group' ? <Users className="w-5 h-5" /> : displayPerson?.name?.charAt(0)}
          </div>
        )}
        <div className="ml-3 flex-1">
          <h3 className="font-medium text-white">{chatType === 'group' ? 'Group Chat' : displayPerson?.name}</h3>
          {appearance.showStatus && <p className="text-xs text-[#6ab2f2]">{chatType === 'group' ? `${people.length} members` : displayPerson?.isOnline ? 'online' : 'last seen recently'}</p>}
        </div>
        <div className="flex items-center gap-2"><Search className="w-5 h-5 text-[#6ab2f2]" /><MoreVertical className="w-5 h-5 text-[#6ab2f2]" /></div>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-1" style={{
        ...getWallpaperStyle(appearance),
        background: appearance.wallpaperUrl ? undefined : 'linear-gradient(180deg, #0f1a24 0%, #0e1621 100%)'
      }}>
        {appearance.showTimestamps && (
          <div className="flex justify-center mb-2"><span className="bg-[#182533] text-[#6ab2f2] text-xs px-3 py-1 rounded-full">{format(today, 'MMMM d')}</span></div>
        )}
        {messages.map((message) => (
          <div key={message.id} className={cn("flex flex-col", message.isOwn ? "items-end" : "items-start")}>
            <div className={cn("max-w-[85%] px-3 py-1.5 rounded-xl", message.isOwn ? "bg-[#2b5278] rounded-tr-[4px]" : "bg-[#182533] rounded-tl-[4px]")} style={{ wordBreak: 'break-word' }}>
              {chatType === 'group' && !message.isOwn && <p className="text-[13px] font-medium text-[#6ab2f2] mb-0.5">{getSenderName(message.senderId, people)}</p>}
              {message.image && <img src={message.image} alt="" className="max-w-full rounded-lg mb-1" />}
              <div className="flex items-end gap-2">
                <p className="text-[15px] text-white leading-[20px]">{message.text}</p>
                {appearance.showTimestamps && <span className="text-[11px] text-[#6ab2f2] whitespace-nowrap">{formatTime(message.timestamp, appearance.use24HourFormat ?? false)}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-[#17212b] p-2 flex items-center gap-2">
        <button className="p-2 text-[#6ab2f2]"><Smile className="w-6 h-6" /></button>
        <div className="flex-1 bg-[#242f3d] rounded-xl px-4 py-2"><input type="text" placeholder="Message" className="w-full bg-transparent text-white outline-none placeholder:text-[#6b7c85]" readOnly /></div>
        <button className="p-2 text-[#6ab2f2]"><Plus className="w-6 h-6" /></button>
        <button className="p-2 text-[#6ab2f2]"><Mic className="w-6 h-6" /></button>
      </div>
    </div>
  );
}

// Messenger
export function MessengerChat({ messages, people, activePerson, chatType, appearance }: PlatformChatProps) {
  const displayPerson = activePerson || people.find(p => p.id !== 'user');
  const bgColor = appearance.darkMode ? 'bg-black' : 'bg-white';
  const textColor = appearance.darkMode ? 'text-white' : 'text-black';
  const subtextColor = appearance.darkMode ? 'text-[#65676b]' : 'text-[#65676b]';
  const otherBubble = appearance.darkMode ? 'bg-[#3a3b3c]' : 'bg-[#e4e6eb]';
  const inputBg = appearance.darkMode ? 'bg-[#3a3b3c]' : 'bg-[#f0f2f5]';

  return (
    <div className={cn("flex flex-col h-full", bgColor)}>
      <div className="px-3 py-2 flex items-center">
        <button className="p-2"><ArrowLeft className="w-6 h-6 text-[#0084ff]" /></button>
        {displayPerson?.avatar ? (
          <img src={displayPerson.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
        ) : (
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00c6ff] to-[#0084ff] flex items-center justify-center text-white font-medium">
            {chatType === 'group' ? <Users className="w-4 h-4" /> : displayPerson?.name?.charAt(0)}
          </div>
        )}
        <div className="ml-3 flex-1">
          <h3 className={cn("font-semibold text-[15px]", textColor)}>{chatType === 'group' ? 'Group' : displayPerson?.name}</h3>
          {appearance.showStatus && <p className={cn("text-xs", subtextColor)}>{displayPerson?.isOnline ? 'Active now' : 'Active 1h ago'}</p>}
        </div>
        <div className="flex gap-4"><Phone className="w-6 h-6 text-[#0084ff]" /><Video className="w-6 h-6 text-[#0084ff]" /></div>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-2" style={getWallpaperStyle(appearance)}>
        {messages.map((message) => (
          <div key={message.id} className={cn("flex flex-col", message.isOwn ? "items-end" : "items-start")}>
            <div className={cn("max-w-[70%] px-3 py-2 rounded-2xl", message.isOwn ? "bg-[#0084ff] text-white" : cn(otherBubble, textColor))} style={{ wordBreak: 'break-word' }}>
              {message.image && <img src={message.image} alt="" className="max-w-full rounded-lg mb-1" />}
              <p className="text-[15px] leading-[20px]">{message.text}</p>
            </div>
            {appearance.showTimestamps && <span className={cn("text-[10px] mt-1", subtextColor)}>{formatTime(message.timestamp, appearance.use24HourFormat ?? false)}</span>}
          </div>
        ))}
      </div>
      <div className="p-2 flex items-center gap-2">
        <button className="p-2"><Plus className="w-6 h-6 text-[#0084ff]" /></button>
        <button className="p-2"><Camera className="w-6 h-6 text-[#0084ff]" /></button>
        <div className={cn("flex-1 rounded-full px-4 py-2", inputBg)}><input type="text" placeholder="Aa" className={cn("w-full bg-transparent text-[15px] outline-none", textColor, appearance.darkMode ? "placeholder:text-[#b0b3b8]" : "placeholder:text-[#65676b]")} readOnly /></div>
        <button className="p-2"><ThumbsUp className="w-6 h-6 text-[#0084ff]" /></button>
      </div>
    </div>
  );
}

// Slack
export function SlackChat({ messages, people, activePerson, chatType, appearance }: PlatformChatProps) {
  const displayPerson = activePerson || people.find(p => p.id !== 'user');
  const bgColor = appearance.darkMode ? 'bg-[#1a1d21]' : 'bg-white';
  const textColor = appearance.darkMode ? 'text-white' : 'text-[#1d1c1d]';
  const subtextColor = appearance.darkMode ? 'text-[#d1d2d3]' : 'text-[#616061]';
  const borderColor = appearance.darkMode ? 'border-[#35373b]' : 'border-[#e1e1e1]';
  const hoverBg = appearance.darkMode ? 'hover:bg-[#222529]' : 'hover:bg-[#f8f8f8]';
  const inputBorder = appearance.darkMode ? 'border-[#565856]' : 'border-[#868686]';

  return (
    <div className={cn("flex flex-col h-full", bgColor)}>
      <div className={cn("px-4 py-3 border-b", bgColor, borderColor)}>
        <div className="flex items-center">
          {chatType === 'group' ? <Hash className={cn("w-5 h-5 mr-2", subtextColor)} /> : appearance.showStatus && <span className={cn("w-2.5 h-2.5 rounded-full mr-2", displayPerson?.isOnline ? "bg-[#2bac76]" : "bg-[#616061]")} />}
          <h3 className={cn("font-bold text-lg", textColor)}>{chatType === 'group' ? 'general' : displayPerson?.name}</h3>
          <ChevronLeft className={cn("w-4 h-4 rotate-[270deg] ml-1", subtextColor)} />
        </div>
      </div>
      <div className={cn("flex-1 overflow-y-auto p-4 space-y-4", bgColor)} style={getWallpaperStyle(appearance)}>
        {messages.map((message) => {
          const sender = people.find(p => p.id === message.senderId);
          const senderAvatar = getSenderAvatar(message.senderId, people);
          return (
            <div key={message.id} className={cn("flex gap-2 px-2 py-1 rounded", hoverBg)}>
              {senderAvatar ? (
                <img src={senderAvatar} alt="" className="w-9 h-9 rounded-lg flex-shrink-0 object-cover" />
              ) : (
                <div className="w-9 h-9 rounded-lg bg-[#4a154b] flex-shrink-0 flex items-center justify-center text-white font-bold text-sm">
                  {(message.isOwn ? 'Y' : sender?.name?.charAt(0)) || 'U'}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2">
                  <span className={cn("font-bold", textColor)}>{message.isOwn ? 'You' : sender?.name}</span>
                  {appearance.showTimestamps && <span className={cn("text-xs", appearance.darkMode ? "text-[#ababad]" : "text-[#616061]")}>{formatTime(message.timestamp, appearance.use24HourFormat ?? false)}</span>}
                </div>
                {message.image && <img src={message.image} alt="" className="max-w-[200px] rounded-lg mt-1" />}
                <p className={cn("text-[15px] break-words", subtextColor)}>{message.text}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className={cn("p-4", bgColor)}>
        <div className={cn("border rounded-lg", inputBorder)}>
          <div className="px-3 py-2"><input type="text" placeholder={`Message ${chatType === 'group' ? '#general' : displayPerson?.name}`} className={cn("w-full bg-transparent outline-none", textColor, appearance.darkMode ? "placeholder:text-[#ababad]" : "placeholder:text-[#616061]")} readOnly /></div>
          <div className={cn("flex items-center justify-between px-3 py-2 border-t", borderColor)}>
            <div className="flex gap-1"><button className={cn("p-1", subtextColor)}><Plus className="w-5 h-5" /></button><button className={cn("p-1", subtextColor)}><Smile className="w-5 h-5" /></button><button className={cn("p-1", subtextColor)}><AtSign className="w-5 h-5" /></button></div>
            <button className="w-8 h-8 bg-[#007a5a] rounded flex items-center justify-center"><Send className="w-4 h-4 text-white" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

// TikTok
export function TikTokChat({ messages, people, activePerson, chatType, appearance }: PlatformChatProps) {
  const displayPerson = activePerson || people.find(p => p.id !== 'user');
  const bgColor = appearance.darkMode ? 'bg-black' : 'bg-white';
  const textColor = appearance.darkMode ? 'text-white' : 'text-black';
  const subtextColor = appearance.darkMode ? 'text-[#8a8b8f]' : 'text-[#8a8b8f]';
  const borderColor = appearance.darkMode ? 'border-[#2f2f2f]' : 'border-[#e8e8e8]';
  const inputBg = appearance.darkMode ? 'bg-[#2f2f2f]' : 'bg-[#f1f1f2]';
  const otherBubble = appearance.darkMode ? 'bg-[#2f2f2f]' : 'bg-[#f1f1f2]';

  return (
    <div className={cn("flex flex-col h-full", bgColor)}>
      <div className={cn("px-4 py-3 flex items-center border-b", borderColor)}>
        <button><ArrowLeft className={cn("w-6 h-6", textColor)} /></button>
        <div className="flex-1 text-center">
          <p className={cn("font-semibold", textColor)}>{chatType === 'group' ? 'Group Chat' : displayPerson?.name}</p>
          {appearance.showStatus && <p className={cn("text-xs", subtextColor)}>{displayPerson?.isOnline ? 'Active now' : 'Tap to view profile'}</p>}
        </div>
        <MoreVertical className={cn("w-6 h-6", textColor)} />
      </div>
      <div className={cn("flex-1 overflow-y-auto p-4 space-y-3", bgColor)} style={getWallpaperStyle(appearance)}>
        {messages.map((message) => (
          <div key={message.id} className={cn("flex flex-col", message.isOwn ? "items-end" : "items-start")}>
            <div className={cn("max-w-[70%] px-4 py-2 rounded-2xl", message.isOwn ? "bg-[#fe2c55] text-white" : cn(otherBubble, textColor))} style={{ wordBreak: 'break-word' }}>
              {message.image && <img src={message.image} alt="" className="max-w-full rounded-lg mb-1" />}
              <p className="text-[15px]">{message.text}</p>
            </div>
            {appearance.showTimestamps && <span className={cn("text-[10px] mt-1", subtextColor)}>{formatTime(message.timestamp, appearance.use24HourFormat ?? false)}</span>}
          </div>
        ))}
      </div>
      <div className={cn("p-3 border-t", borderColor)}>
        <div className={cn("flex items-center gap-3 rounded-full px-4 py-2.5", inputBg)}>
          <input type="text" placeholder="Send a message..." className={cn("flex-1 bg-transparent text-sm outline-none", textColor, "placeholder:text-[#8a8b8f]")} readOnly />
          <Smile className={cn("w-6 h-6", subtextColor)} />
        </div>
      </div>
    </div>
  );
}

// Snapchat
export function SnapchatChat({ messages, people, activePerson, chatType, appearance }: PlatformChatProps) {
  const displayPerson = activePerson || people.find(p => p.id !== 'user');
  const bgColor = appearance.darkMode ? 'bg-[#1c1c1c]' : 'bg-white';
  const chatBg = appearance.darkMode ? 'bg-[#2a2a2a]' : 'bg-gray-100';
  const textColor = appearance.darkMode ? 'text-white' : 'text-gray-900';
  const subtextColor = appearance.darkMode ? 'text-gray-400' : 'text-gray-500';
  const borderColor = appearance.darkMode ? 'border-[#3a3a3a]' : 'border-gray-200';
  const otherBubble = appearance.darkMode ? 'bg-[#3a3a3a] text-white' : 'bg-white text-gray-900';
  const inputBg = appearance.darkMode ? 'bg-[#3a3a3a]' : 'bg-gray-100';

  return (
    <div className={cn("flex flex-col h-full", bgColor)}>
      <div className={cn("px-3 py-2 flex items-center", bgColor)}>
        <button className="p-2"><ArrowLeft className={cn("w-6 h-6", textColor)} /></button>
        {displayPerson?.avatar ? (
          <img src={displayPerson.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-[#fffc00] flex items-center justify-center">
            {chatType === 'group' ? <Users className="w-5 h-5 text-black" /> : <span className="text-lg font-bold text-black">{displayPerson?.name?.charAt(0)}</span>}
          </div>
        )}
        <div className="ml-2 flex-1">
          <p className={cn("font-semibold", textColor)}>{chatType === 'group' ? 'Group' : displayPerson?.name}</p>
          {appearance.showStatus && <p className={cn("text-xs", subtextColor)}>{displayPerson?.isOnline ? 'Active now' : 'Snap score: 12,345'}</p>}
        </div>
        <div className="flex gap-2"><Phone className={cn("w-6 h-6", textColor)} /><Video className={cn("w-6 h-6", textColor)} /></div>
      </div>
      <div className={cn("flex-1 overflow-y-auto p-4 space-y-2", chatBg)} style={getWallpaperStyle(appearance)}>
        {messages.map((message) => (
          <div key={message.id} className={cn("flex flex-col", message.isOwn ? "items-end" : "items-start")}>
            <div className={cn("max-w-[75%] px-4 py-2 rounded-2xl shadow-sm", message.isOwn ? "bg-[#0eadff] text-white" : otherBubble)} style={{ wordBreak: 'break-word' }}>
              {chatType === 'group' && !message.isOwn && <p className={cn("text-[11px] font-medium mb-0.5", subtextColor)}>{getSenderName(message.senderId, people)}</p>}
              {message.image && <img src={message.image} alt="" className="max-w-full rounded-lg mb-1" />}
              <p className="text-[15px]">{message.text}</p>
            </div>
            {appearance.showTimestamps && <span className={cn("text-[10px] mt-0.5", subtextColor)}>{formatTime(message.timestamp, appearance.use24HourFormat ?? false)}</span>}
          </div>
        ))}
      </div>
      <div className={cn("p-3 border-t", bgColor, borderColor)}>
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-full bg-[#fffc00] flex items-center justify-center"><Camera className="w-5 h-5 text-black" /></button>
          <div className={cn("flex-1 rounded-full px-4 py-2.5", inputBg)}><input type="text" placeholder="Chat" className={cn("w-full bg-transparent outline-none", textColor, "placeholder:text-gray-500")} readOnly /></div>
          <button className="p-2"><Send className={cn("w-6 h-6", subtextColor)} /></button>
        </div>
      </div>
    </div>
  );
}

// Reddit
export function RedditChat({ messages, people, activePerson, chatType, appearance }: PlatformChatProps) {
  const displayPerson = activePerson || people.find(p => p.id !== 'user');
  const bgColor = appearance.darkMode ? 'bg-[#0b1416]' : 'bg-white';
  const headerBg = appearance.darkMode ? 'bg-[#1a1a1b]' : 'bg-white';
  const textColor = appearance.darkMode ? 'text-[#d7dadc]' : 'text-[#1a1a1b]';
  const subtextColor = appearance.darkMode ? 'text-[#818384]' : 'text-[#7c7c7c]';
  const borderColor = appearance.darkMode ? 'border-[#343536]' : 'border-[#edeff1]';
  const otherBubble = appearance.darkMode ? 'bg-[#272729] text-[#d7dadc]' : 'bg-[#f6f7f8] text-[#1a1a1b]';
  const inputBg = appearance.darkMode ? 'bg-[#272729]' : 'bg-[#f6f7f8]';

  return (
    <div className={cn("flex flex-col h-full", bgColor)}>
      <div className={cn("px-4 py-3 flex items-center border-b", headerBg, borderColor)}>
        <button><ArrowLeft className={cn("w-5 h-5", textColor)} /></button>
        {displayPerson?.avatar ? (
          <img src={displayPerson.avatar} alt="" className="w-8 h-8 rounded-full ml-3 object-cover" />
        ) : (
          <div className="w-8 h-8 rounded-full bg-[#ff4500] ml-3 flex items-center justify-center text-white text-sm font-bold">
            {chatType === 'group' ? <Users className="w-4 h-4" /> : displayPerson?.name?.charAt(0)}
          </div>
        )}
        <div className="ml-2 flex-1">
          <p className={cn("font-medium", textColor)}>{chatType === 'group' ? 'Group Chat' : `u/${displayPerson?.name}`}</p>
          {appearance.showStatus && <p className={cn("text-xs", subtextColor)}>{displayPerson?.isOnline ? 'Online' : 'Offline'}</p>}
        </div>
        <MoreVertical className={cn("w-5 h-5", textColor)} />
      </div>
      <div className={cn("flex-1 overflow-y-auto p-4 space-y-3", bgColor)} style={getWallpaperStyle(appearance)}>
        {messages.map((message) => (
          <div key={message.id} className={cn("flex flex-col", message.isOwn ? "items-end" : "items-start")}>
            <div className={cn("max-w-[75%] px-3 py-2 rounded-2xl", message.isOwn ? "bg-[#0079d3] text-white" : otherBubble)} style={{ wordBreak: 'break-word' }}>
              {message.image && <img src={message.image} alt="" className="max-w-full rounded-lg mb-1" />}
              <p className="text-[14px] leading-[1.3]">{message.text}</p>
            </div>
            {appearance.showTimestamps && <span className={cn("text-[10px] mt-1", subtextColor)}>{formatTime(message.timestamp, appearance.use24HourFormat ?? false)}</span>}
          </div>
        ))}
      </div>
      <div className={cn("p-4 border-t", bgColor, borderColor)}>
        <div className={cn("flex items-center gap-2 rounded-full px-4 py-2", inputBg)}>
          <input type="text" placeholder="Message" className={cn("flex-1 bg-transparent text-sm outline-none", textColor, "placeholder:text-[#818384]")} readOnly />
          <button className="w-8 h-8 rounded-full bg-[#ff4500] flex items-center justify-center"><Send className="w-4 h-4 text-white" /></button>
        </div>
      </div>
    </div>
  );
}

// LINE
export function LineChat({ messages, people, activePerson, chatType, appearance }: PlatformChatProps) {
  const displayPerson = activePerson || people.find(p => p.id !== 'user');
  const bgColor = appearance.darkMode ? 'bg-[#1a1a1a]' : 'bg-[#7494b7]';
  const textColor = appearance.darkMode ? 'text-white' : 'text-white';
  const headerBg = appearance.darkMode ? 'bg-[#2a2a2a]' : 'bg-[#00B900]';

  return (
    <div className={cn("flex flex-col h-full", bgColor)}>
      <div className={cn("px-3 py-2 flex items-center", headerBg)}>
        <button className="p-2"><ArrowLeft className={cn("w-5 h-5", textColor)} /></button>
        <div className="flex-1 text-center">
          <h3 className={cn("font-medium", textColor)}>{chatType === 'group' ? 'Group' : displayPerson?.name}</h3>
        </div>
        <Phone className={cn("w-5 h-5", textColor)} />
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-2" style={getWallpaperStyle(appearance)}>
        {messages.map((message) => (
          <div key={message.id} className={cn("flex flex-col", message.isOwn ? "items-end" : "items-start")}>
            <div className={cn("max-w-[75%] px-3 py-2 rounded-2xl", message.isOwn ? "bg-[#00B900] text-white rounded-br-none" : "bg-white text-black rounded-bl-none")} style={{ wordBreak: 'break-word' }}>
              {message.image && <img src={message.image} alt="" className="max-w-full rounded-lg mb-1" />}
              <p className="text-[15px]">{message.text}</p>
            </div>
            {appearance.showTimestamps && <span className="text-[10px] text-white/70 mt-1">{formatTime(message.timestamp, appearance.use24HourFormat ?? false)}</span>}
          </div>
        ))}
      </div>
      <div className={cn("p-2", appearance.darkMode ? "bg-[#2a2a2a]" : "bg-white")}>
        <div className="flex items-center gap-2">
          <Plus className="w-6 h-6 text-gray-500" />
          <div className="flex-1 bg-gray-100 rounded-full px-4 py-2">
            <input type="text" placeholder="Message" className="w-full bg-transparent outline-none text-sm" readOnly />
          </div>
          <Mic className="w-6 h-6 text-gray-500" />
        </div>
      </div>
    </div>
  );
}

// Microsoft Teams
export function TeamsChat({ messages, people, activePerson, chatType, appearance }: PlatformChatProps) {
  const displayPerson = activePerson || people.find(p => p.id !== 'user');
  const bgColor = appearance.darkMode ? 'bg-[#1f1f1f]' : 'bg-[#f5f5f5]';
  const headerBg = appearance.darkMode ? 'bg-[#292929]' : 'bg-white';
  const textColor = appearance.darkMode ? 'text-white' : 'text-[#252423]';
  const subtextColor = appearance.darkMode ? 'text-[#c8c6c4]' : 'text-[#605e5c]';
  const borderColor = appearance.darkMode ? 'border-[#3b3a39]' : 'border-[#edebe9]';
  const msgBg = appearance.darkMode ? 'bg-[#292929]' : 'bg-white';

  return (
    <div className={cn("flex flex-col h-full", bgColor)}>
      <div className={cn("px-4 py-3 flex items-center border-b", headerBg, borderColor)}>
        <button><ArrowLeft className={cn("w-5 h-5", textColor)} /></button>
        {displayPerson?.avatar ? (
          <img src={displayPerson.avatar} alt="" className="w-10 h-10 rounded-full ml-3 object-cover" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-[#6264a7] ml-3 flex items-center justify-center text-white font-medium">
            {chatType === 'group' ? <Users className="w-5 h-5" /> : displayPerson?.name?.charAt(0)}
          </div>
        )}
        <div className="ml-3 flex-1">
          <h3 className={cn("font-semibold", textColor)}>{chatType === 'group' ? 'Group Chat' : displayPerson?.name}</h3>
          {appearance.showStatus && <p className={cn("text-xs", subtextColor)}>{displayPerson?.isOnline ? 'Available' : 'Away'}</p>}
        </div>
        <div className="flex gap-3"><Video className={cn("w-5 h-5", subtextColor)} /><Phone className={cn("w-5 h-5", subtextColor)} /></div>
      </div>
      <div className={cn("flex-1 overflow-y-auto p-4 space-y-4", bgColor)} style={getWallpaperStyle(appearance)}>
        {messages.map((message) => {
          const sender = people.find(p => p.id === message.senderId);
          return (
            <div key={message.id} className={cn("flex gap-3", msgBg, "rounded-lg p-3")}>
              {sender?.avatar ? (
                <img src={sender.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
              ) : (
                <div className="w-8 h-8 rounded-full bg-[#6264a7] flex items-center justify-center text-white text-sm font-medium">
                  {message.isOwn ? 'Y' : sender?.name?.charAt(0)}
                </div>
              )}
              <div className="flex-1">
                <div className="flex items-baseline gap-2">
                  <span className={cn("font-semibold text-sm", textColor)}>{message.isOwn ? 'You' : sender?.name}</span>
                  {appearance.showTimestamps && <span className={cn("text-xs", subtextColor)}>{formatTime(message.timestamp, appearance.use24HourFormat ?? false)}</span>}
                </div>
                {message.image && <img src={message.image} alt="" className="max-w-[200px] rounded-lg mt-1" />}
                <p className={cn("text-[14px] mt-1", textColor)}>{message.text}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className={cn("p-4 border-t", headerBg, borderColor)}>
        <div className={cn("rounded-lg border px-4 py-3", borderColor)}>
          <input type="text" placeholder="Type a new message" className={cn("w-full bg-transparent outline-none text-sm", textColor, "placeholder:text-[#605e5c]")} readOnly />
        </div>
      </div>
    </div>
  );
}

// Signal
export function SignalChat({ messages, people, activePerson, chatType, appearance }: PlatformChatProps) {
  const displayPerson = activePerson || people.find(p => p.id !== 'user');
  const bgColor = appearance.darkMode ? 'bg-[#1b1c1f]' : 'bg-[#efeee9]';
  const headerBg = appearance.darkMode ? 'bg-[#1b1c1f]' : 'bg-white';
  const textColor = appearance.darkMode ? 'text-white' : 'text-black';
  const subtextColor = appearance.darkMode ? 'text-[#8b8b8e]' : 'text-[#5e5e5e]';

  return (
    <div className={cn("flex flex-col h-full", bgColor)}>
      <div className={cn("px-3 py-2 flex items-center border-b", headerBg, appearance.darkMode ? "border-[#3a3a3c]" : "border-[#e0e0e0]")}>
        <button><ArrowLeft className={cn("w-5 h-5 text-[#3a76f0]")} /></button>
        {displayPerson?.avatar ? (
          <img src={displayPerson.avatar} alt="" className="w-10 h-10 rounded-full ml-2 object-cover" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-[#3a76f0] ml-2 flex items-center justify-center text-white font-medium">
            {chatType === 'group' ? <Users className="w-5 h-5" /> : displayPerson?.name?.charAt(0)}
          </div>
        )}
        <div className="ml-3 flex-1">
          <h3 className={cn("font-semibold", textColor)}>{chatType === 'group' ? 'Group' : displayPerson?.name}</h3>
          {appearance.showStatus && <p className={cn("text-xs", subtextColor)}>{displayPerson?.isOnline ? 'Online' : 'Last seen recently'}</p>}
        </div>
        <div className="flex gap-3"><Video className="w-5 h-5 text-[#3a76f0]" /><Phone className="w-5 h-5 text-[#3a76f0]" /></div>
      </div>
      <div className={cn("flex-1 overflow-y-auto p-3 space-y-2", bgColor)} style={getWallpaperStyle(appearance)}>
        {messages.map((message) => (
          <div key={message.id} className={cn("flex flex-col", message.isOwn ? "items-end" : "items-start")}>
            <div className={cn("max-w-[75%] px-3 py-2 rounded-2xl", message.isOwn ? "bg-[#3a76f0] text-white rounded-br-sm" : appearance.darkMode ? "bg-[#3a3a3c] text-white rounded-bl-sm" : "bg-white text-black rounded-bl-sm")} style={{ wordBreak: 'break-word' }}>
              {message.image && <img src={message.image} alt="" className="max-w-full rounded-lg mb-1" />}
              <p className="text-[15px]">{message.text}</p>
            </div>
            {appearance.showTimestamps && <span className={cn("text-[10px] mt-1", subtextColor)}>{formatTime(message.timestamp, appearance.use24HourFormat ?? false)}</span>}
          </div>
        ))}
      </div>
      <div className={cn("p-2 border-t", headerBg, appearance.darkMode ? "border-[#3a3a3c]" : "border-[#e0e0e0]")}>
        <div className="flex items-center gap-2">
          <Plus className="w-6 h-6 text-[#3a76f0]" />
          <div className={cn("flex-1 rounded-full px-4 py-2", appearance.darkMode ? "bg-[#3a3a3c]" : "bg-white border border-[#e0e0e0]")}>
            <input type="text" placeholder="Signal message" className={cn("w-full bg-transparent outline-none text-sm", textColor)} readOnly />
          </div>
          <Mic className="w-6 h-6 text-[#3a76f0]" />
        </div>
      </div>
    </div>
  );
}

// Tinder
export function TinderChat({ messages, people, activePerson, chatType, appearance }: PlatformChatProps) {
  const displayPerson = activePerson || people.find(p => p.id !== 'user');
  const bgColor = appearance.darkMode ? 'bg-[#111418]' : 'bg-white';
  const headerBg = appearance.darkMode ? 'bg-[#111418]' : 'bg-white';
  const textColor = appearance.darkMode ? 'text-white' : 'text-[#21262e]';
  const subtextColor = appearance.darkMode ? 'text-[#656e7b]' : 'text-[#656e7b]';

  return (
    <div className={cn("flex flex-col h-full", bgColor)}>
      <div className={cn("px-4 py-3 flex items-center border-b", headerBg, appearance.darkMode ? "border-[#2d3139]" : "border-[#e4e4e4]")}>
        <button><ArrowLeft className={cn("w-6 h-6", textColor)} /></button>
        {displayPerson?.avatar ? (
          <img src={displayPerson.avatar} alt="" className="w-12 h-12 rounded-full ml-3 object-cover" />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#fd267a] to-[#ff6036] ml-3 flex items-center justify-center text-white text-xl font-bold">
            {displayPerson?.name?.charAt(0)}
          </div>
        )}
        <div className="ml-3 flex-1">
          <h3 className={cn("font-bold text-lg", textColor)}>{displayPerson?.name}</h3>
          {appearance.showStatus && <p className={cn("text-sm", subtextColor)}>You matched!</p>}
        </div>
      </div>
      <div className={cn("flex-1 overflow-y-auto p-4 space-y-3", bgColor)} style={getWallpaperStyle(appearance)}>
        {messages.map((message) => (
          <div key={message.id} className={cn("flex flex-col", message.isOwn ? "items-end" : "items-start")}>
            <div className={cn("max-w-[75%] px-4 py-3 rounded-2xl", message.isOwn ? "bg-gradient-to-r from-[#fd267a] to-[#ff6036] text-white" : appearance.darkMode ? "bg-[#2d3139] text-white" : "bg-[#f0f2f4] text-[#21262e]")} style={{ wordBreak: 'break-word' }}>
              {message.image && <img src={message.image} alt="" className="max-w-full rounded-lg mb-1" />}
              <p className="text-[15px]">{message.text}</p>
            </div>
            {appearance.showTimestamps && <span className={cn("text-[10px] mt-1", subtextColor)}>{formatTime(message.timestamp, appearance.use24HourFormat ?? false)}</span>}
          </div>
        ))}
      </div>
      <div className={cn("p-4 border-t", headerBg, appearance.darkMode ? "border-[#2d3139]" : "border-[#e4e4e4]")}>
        <div className={cn("flex items-center gap-3 rounded-full px-4 py-3", appearance.darkMode ? "bg-[#2d3139]" : "bg-[#f0f2f4]")}>
          <input type="text" placeholder="Type a message..." className={cn("flex-1 bg-transparent outline-none text-[15px]", textColor, "placeholder:text-[#656e7b]")} readOnly />
          <button className="w-10 h-10 rounded-full bg-gradient-to-r from-[#fd267a] to-[#ff6036] flex items-center justify-center">
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}

// WeChat
export function WeChatChat({ messages, people, activePerson, chatType, appearance }: PlatformChatProps) {
  const displayPerson = activePerson || people.find(p => p.id !== 'user');
  const bgColor = appearance.darkMode ? 'bg-[#1e1e1e]' : 'bg-[#ededed]';
  const headerBg = appearance.darkMode ? 'bg-[#2e2e2e]' : 'bg-[#ededed]';
  const textColor = appearance.darkMode ? 'text-white' : 'text-black';

  return (
    <div className={cn("flex flex-col h-full", bgColor)}>
      <div className={cn("px-3 py-2 flex items-center border-b", headerBg, appearance.darkMode ? "border-[#3a3a3a]" : "border-[#d9d9d9]")}>
        <button><ArrowLeft className={cn("w-5 h-5", textColor)} /></button>
        <h3 className={cn("flex-1 text-center font-medium", textColor)}>{chatType === 'group' ? 'Group Chat' : displayPerson?.name}</h3>
        <MoreVertical className={cn("w-5 h-5", textColor)} />
      </div>
      <div className={cn("flex-1 overflow-y-auto p-3 space-y-3", bgColor)} style={getWallpaperStyle(appearance)}>
        {messages.map((message) => {
          const senderAvatar = getSenderAvatar(message.senderId, people);
          return (
            <div key={message.id} className={cn("flex gap-2", message.isOwn ? "flex-row-reverse" : "flex-row")}>
              {senderAvatar ? (
                <img src={senderAvatar} alt="" className="w-10 h-10 rounded flex-shrink-0 object-cover" />
              ) : (
                <div className="w-10 h-10 rounded bg-[#07c160] flex-shrink-0 flex items-center justify-center text-white font-medium">
                  {message.isOwn ? 'Y' : people.find(p => p.id === message.senderId)?.name?.charAt(0)}
                </div>
              )}
              <div className="flex flex-col">
                <div className={cn("max-w-[65%] px-3 py-2 rounded-lg relative", message.isOwn ? "bg-[#95ec69] text-black" : "bg-white text-black")} style={{ wordBreak: 'break-word' }}>
                  {message.image && <img src={message.image} alt="" className="max-w-full rounded-lg mb-1" />}
                  <p className="text-[15px]">{message.text}</p>
                </div>
                {appearance.showTimestamps && <span className={cn("text-[10px] mt-1 text-[#999]", message.isOwn ? "text-right" : "text-left")}>{formatTime(message.timestamp, appearance.use24HourFormat ?? false)}</span>}
              </div>
            </div>
          );
        })}
      </div>
      <div className={cn("p-2 border-t", headerBg, appearance.darkMode ? "border-[#3a3a3a]" : "border-[#d9d9d9]")}>
        <div className="flex items-center gap-2">
          <Mic className={cn("w-6 h-6", textColor)} />
          <div className="flex-1 bg-white rounded px-3 py-2">
            <input type="text" className="w-full bg-transparent outline-none text-sm" readOnly />
          </div>
          <Smile className={cn("w-6 h-6", textColor)} />
          <Plus className={cn("w-6 h-6", textColor)} />
        </div>
      </div>
    </div>
  );
}

// X (Twitter DMs)
export function XChat({ messages, people, activePerson, chatType, appearance }: PlatformChatProps) {
  const displayPerson = activePerson || people.find(p => p.id !== 'user');
  const bgColor = appearance.darkMode ? 'bg-black' : 'bg-white';
  const textColor = appearance.darkMode ? 'text-white' : 'text-black';
  const subtextColor = appearance.darkMode ? 'text-[#71767b]' : 'text-[#536471]';
  const borderColor = appearance.darkMode ? 'border-[#2f3336]' : 'border-[#eff3f4]';

  return (
    <div className={cn("flex flex-col h-full", bgColor)}>
      <div className={cn("px-4 py-3 flex items-center border-b", borderColor)}>
        <button><ArrowLeft className={cn("w-5 h-5", textColor)} /></button>
        {displayPerson?.avatar ? (
          <img src={displayPerson.avatar} alt="" className="w-10 h-10 rounded-full ml-4 object-cover" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-[#1d9bf0] ml-4 flex items-center justify-center text-white font-bold">
            {displayPerson?.name?.charAt(0)}
          </div>
        )}
        <div className="ml-3 flex-1">
          <h3 className={cn("font-bold", textColor)}>{displayPerson?.name}</h3>
          <p className={cn("text-sm", subtextColor)}>@{displayPerson?.name?.toLowerCase().replace(' ', '')}</p>
        </div>
      </div>
      <div className={cn("flex-1 overflow-y-auto p-4 space-y-3", bgColor)} style={getWallpaperStyle(appearance)}>
        {messages.map((message) => (
          <div key={message.id} className={cn("flex flex-col", message.isOwn ? "items-end" : "items-start")}>
            <div className={cn("max-w-[75%] px-4 py-3 rounded-2xl", message.isOwn ? "bg-[#1d9bf0] text-white rounded-br-sm" : appearance.darkMode ? "bg-[#2f3336] text-white rounded-bl-sm" : "bg-[#eff3f4] text-black rounded-bl-sm")} style={{ wordBreak: 'break-word' }}>
              {message.image && <img src={message.image} alt="" className="max-w-full rounded-lg mb-1" />}
              <p className="text-[15px]">{message.text}</p>
            </div>
            {appearance.showTimestamps && <span className={cn("text-[11px] mt-1", subtextColor)}>{formatTime(message.timestamp, appearance.use24HourFormat ?? false)}</span>}
          </div>
        ))}
      </div>
      <div className={cn("p-4 border-t", borderColor)}>
        <div className={cn("flex items-center gap-3 rounded-2xl border px-4 py-2", borderColor)}>
          <Image className={cn("w-5 h-5", subtextColor)} />
          <input type="text" placeholder="Start a new message" className={cn("flex-1 bg-transparent outline-none text-[15px]", textColor, "placeholder:text-[#71767b]")} readOnly />
          <Send className={cn("w-5 h-5 text-[#1d9bf0]")} />
        </div>
      </div>
    </div>
  );
}

export { ChatGPTChat } from './ChatGPTChat';
export { ClaudeChat } from './ClaudeChat';
export { GeminiChat } from './GeminiChat';
export { GrokChat } from './GrokChat';
