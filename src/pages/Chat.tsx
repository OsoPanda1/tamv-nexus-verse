import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  MessageCircle, 
  Send, 
  Plus, 
  Search,
  Users,
  MoreVertical,
  Phone,
  Video,
  Smile,
  Paperclip
} from "lucide-react";

const Chat = () => {
  const [selectedChat, setSelectedChat] = useState(1);

  const chats = [
    { id: 1, name: "Equipo TAMV", avatar: "👥", lastMessage: "¡Nuevo update disponible!", time: "hace 5 min", unread: 3, online: true },
    { id: 2, name: "Maria Santos", avatar: "👩", lastMessage: "¿Viste el nuevo DreamSpace?", time: "hace 1 hora", unread: 1, online: true },
    { id: 3, name: "Tech Innovators", avatar: "💻", lastMessage: "Reunión mañana a las 10", time: "hace 2 horas", unread: 0, online: false },
    { id: 4, name: "Carlos Rivera", avatar: "👨", lastMessage: "Gracias por tu ayuda", time: "ayer", unread: 0, online: false },
    { id: 5, name: "Design Studio", avatar: "🎨", lastMessage: "Nuevo proyecto compartido", time: "hace 2 días", unread: 0, online: true },
  ];

  const messages = [
    { id: 1, sender: "other", content: "¡Hola! ¿Cómo estás?", time: "10:30 AM", avatar: "👥" },
    { id: 2, sender: "me", content: "¡Muy bien! Trabajando en un nuevo DreamSpace", time: "10:32 AM" },
    { id: 3, sender: "other", content: "¡Genial! ¿Ya probaste la nueva función de Isabella AI?", time: "10:33 AM", avatar: "👥" },
    { id: 4, sender: "me", content: "Sí, es increíble. La integración emocional funciona perfectamente", time: "10:35 AM" },
    { id: 5, sender: "other", content: "¡Nuevo update disponible!", time: "10:40 AM", avatar: "👥" },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid md:grid-cols-12 gap-6">
          {/* Sidebar - Chats List */}
          <Card className="md:col-span-4 glass-effect p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Mensajes</h2>
              <Button size="icon" variant="ghost" className="rounded-full">
                <Plus className="h-5 w-5" />
              </Button>
            </div>

            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Buscar conversaciones..." 
                className="pl-10 bg-background/50"
              />
            </div>

            <div className="flex gap-2 mb-4">
              <Button size="sm" variant="default">Todos</Button>
              <Button size="sm" variant="outline">Grupos</Button>
              <Button size="sm" variant="outline">Canales</Button>
            </div>

            <ScrollArea className="h-[calc(100vh-300px)]">
              <div className="space-y-2">
                {chats.map((chat) => (
                  <div
                    key={chat.id}
                    onClick={() => setSelectedChat(chat.id)}
                    className={`p-3 rounded-lg cursor-pointer transition-all ${
                      selectedChat === chat.id
                        ? "bg-primary/10 border border-primary/30"
                        : "hover:bg-muted/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl">
                          {chat.avatar}
                        </div>
                        {chat.online && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold truncate">{chat.name}</h3>
                          <span className="text-xs text-muted-foreground">{chat.time}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-muted-foreground truncate flex-1">
                            {chat.lastMessage}
                          </p>
                          {chat.unread > 0 && (
                            <Badge className="ml-2 bg-primary text-white">
                              {chat.unread}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </Card>

          {/* Main Chat Area */}
          <Card className="md:col-span-8 glass-effect flex flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b border-border/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xl">
                    👥
                  </div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></div>
                </div>
                <div>
                  <h3 className="font-semibold">Equipo TAMV</h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    12 miembros en línea
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button size="icon" variant="ghost">
                  <Phone className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost">
                  <Video className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost">
                  <MoreVertical className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Messages Area */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"}`}
                  >
                    <div className={`flex gap-2 max-w-[70%] ${message.sender === "me" ? "flex-row-reverse" : ""}`}>
                      {message.sender === "other" && (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-sm flex-shrink-0">
                          {message.avatar}
                        </div>
                      )}
                      <div>
                        <div
                          className={`p-3 rounded-2xl ${
                            message.sender === "me"
                              ? "bg-gradient-to-r from-primary to-secondary text-white"
                              : "bg-muted"
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 px-1">
                          {message.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Input Area */}
            <div className="p-4 border-t border-border/50">
              <div className="flex items-center gap-2">
                <Button size="icon" variant="ghost">
                  <Paperclip className="h-5 w-5" />
                </Button>
                <Input 
                  placeholder="Escribe un mensaje..." 
                  className="flex-1 bg-background/50"
                />
                <Button size="icon" variant="ghost">
                  <Smile className="h-5 w-5" />
                </Button>
                <Button size="icon" className="bg-gradient-to-r from-primary to-secondary">
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Chat;
