import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { 
  Settings as SettingsIcon, 
  User,
  Bell,
  Shield,
  Globe,
  Palette,
  Key,
  Database,
  Sparkles,
  Link as LinkIcon
} from "lucide-react";

const Settings = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <SettingsIcon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Configuración</h1>
              <p className="text-muted-foreground">Personaliza tu experiencia TAMV</p>
            </div>
          </div>
        </div>

        {/* Settings Tabs */}
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="mb-6 w-full md:w-auto">
            <TabsTrigger value="profile" className="gap-2">
              <User className="h-4 w-4" />
              Perfil
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="h-4 w-4" />
              Notificaciones
            </TabsTrigger>
            <TabsTrigger value="privacy" className="gap-2">
              <Shield className="h-4 w-4" />
              Privacidad
            </TabsTrigger>
            <TabsTrigger value="appearance" className="gap-2">
              <Palette className="h-4 w-4" />
              Apariencia
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <div className="space-y-6">
              <Card className="glass-effect p-6">
                <h3 className="text-lg font-semibold mb-4">Información Personal</h3>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Nombre</Label>
                      <Input id="firstName" defaultValue="Alex" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Apellido</Label>
                      <Input id="lastName" defaultValue="Quantum" className="mt-1" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="username">Nombre de usuario</Label>
                    <Input id="username" defaultValue="@alexquantum" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="bio">Biografía</Label>
                    <textarea
                      id="bio"
                      rows={4}
                      className="w-full mt-1 px-3 py-2 rounded-lg bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                      defaultValue="Explorador digital del metaverso TAMV 🚀"
                    />
                  </div>
                  <div>
                    <Label htmlFor="location">Ubicación</Label>
                    <Input id="location" defaultValue="San Francisco, CA" className="mt-1" />
                  </div>
                </div>
                <Button className="mt-6 bg-gradient-to-r from-primary to-secondary">
                  Guardar Cambios
                </Button>
              </Card>

              <Card className="glass-effect p-6">
                <h3 className="text-lg font-semibold mb-4">Isabella AI</h3>
                <div className="flex items-center gap-4 mb-4">
                  <Sparkles className="h-8 w-8 text-primary" />
                  <div className="flex-1">
                    <p className="font-medium">Asistente Personal Activo</p>
                    <p className="text-sm text-muted-foreground">
                      Isabella está monitoreando tu bienestar emocional
                    </p>
                  </div>
                  <Button variant="outline">Configurar</Button>
                </div>
                <Separator className="my-4" />
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">Análisis Emocional</p>
                      <p className="text-xs text-muted-foreground">Monitoreo continuo de estado emocional</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">Sugerencias Proactivas</p>
                      <p className="text-xs text-muted-foreground">Isabella puede sugerir acciones</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">Voz y Personalidad</p>
                      <p className="text-xs text-muted-foreground">Adaptar tono según contexto</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <Card className="glass-effect p-6">
              <h3 className="text-lg font-semibold mb-4">Preferencias de Notificaciones</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Mensajes Directos</p>
                    <p className="text-sm text-muted-foreground">Recibir notificaciones de nuevos mensajes</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Menciones</p>
                    <p className="text-sm text-muted-foreground">Cuando alguien te menciona</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Lives</p>
                    <p className="text-sm text-muted-foreground">Cuando inicia un live que sigues</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">DreamSpaces</p>
                    <p className="text-sm text-muted-foreground">Invitaciones y eventos en espacios</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Crisis Monitor</p>
                    <p className="text-sm text-muted-foreground">Alertas importantes del sistema</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Book PI</p>
                    <p className="text-sm text-muted-foreground">Actualizaciones de tu PI Score</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-sm text-muted-foreground">Resumen semanal por correo</p>
                  </div>
                  <Switch />
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Privacy Tab */}
          <TabsContent value="privacy">
            <div className="space-y-6">
              <Card className="glass-effect p-6">
                <h3 className="text-lg font-semibold mb-4">Privacidad y Seguridad</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Perfil Público</p>
                      <p className="text-sm text-muted-foreground">Tu perfil es visible para todos</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Mostrar PI Score</p>
                      <p className="text-sm text-muted-foreground">Hacer visible tu puntuación de integridad</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Assets Públicos</p>
                      <p className="text-sm text-muted-foreground">Galería visible para otros usuarios</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Ubicación</p>
                      <p className="text-sm text-muted-foreground">Compartir ubicación en DreamSpaces</p>
                    </div>
                    <Switch />
                  </div>
                </div>
              </Card>

              <Card className="glass-effect p-6">
                <h3 className="text-lg font-semibold mb-4">Autenticación</h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="currentPassword">Contraseña Actual</Label>
                    <Input id="currentPassword" type="password" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="newPassword">Nueva Contraseña</Label>
                    <Input id="newPassword" type="password" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="confirmPassword">Confirmar Nueva Contraseña</Label>
                    <Input id="confirmPassword" type="password" className="mt-1" />
                  </div>
                  <Button variant="outline">
                    <Key className="h-4 w-4 mr-2" />
                    Cambiar Contraseña
                  </Button>
                </div>
              </Card>

              <Card className="glass-effect p-6 border-destructive/30">
                <h3 className="text-lg font-semibold mb-4 text-destructive">Zona de Peligro</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Exportar Datos</p>
                      <p className="text-sm text-muted-foreground">Descargar toda tu información</p>
                    </div>
                    <Button variant="outline">
                      <Database className="h-4 w-4 mr-2" />
                      Exportar
                    </Button>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Eliminar Cuenta</p>
                      <p className="text-sm text-muted-foreground">Esta acción es permanente</p>
                    </div>
                    <Button variant="destructive">Eliminar</Button>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Appearance Tab */}
          <TabsContent value="appearance">
            <Card className="glass-effect p-6">
              <h3 className="text-lg font-semibold mb-4">Apariencia y Personalización</h3>
              <div className="space-y-6">
                <div>
                  <Label className="mb-3 block">Tema</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <button className="p-4 rounded-lg border-2 border-primary bg-background hover:bg-muted transition-colors">
                      <div className="w-full h-20 rounded bg-gradient-to-br from-background to-muted mb-2"></div>
                      <p className="text-sm font-medium">Oscuro</p>
                    </button>
                    <button className="p-4 rounded-lg border border-border hover:bg-muted transition-colors">
                      <div className="w-full h-20 rounded bg-gradient-to-br from-white to-gray-100 mb-2"></div>
                      <p className="text-sm font-medium">Claro</p>
                    </button>
                  </div>
                </div>

                <Separator />

                <div>
                  <Label className="mb-3 block">Color de Acento</Label>
                  <div className="grid grid-cols-4 gap-3">
                    {[
                      { name: "Cyan", class: "bg-gradient-to-br from-cyan-500 to-blue-500" },
                      { name: "Purple", class: "bg-gradient-to-br from-purple-500 to-pink-500" },
                      { name: "Green", class: "bg-gradient-to-br from-green-500 to-emerald-500" },
                      { name: "Orange", class: "bg-gradient-to-br from-orange-500 to-red-500" }
                    ].map((color) => (
                      <button
                        key={color.name}
                        className="aspect-square rounded-lg hover:scale-105 transition-transform relative group"
                      >
                        <div className={`w-full h-full rounded-lg ${color.class}`}></div>
                        {color.name === "Cyan" && (
                          <div className="absolute inset-0 rounded-lg border-2 border-white"></div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Animaciones</p>
                      <p className="text-sm text-muted-foreground">Efectos visuales y transiciones</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Efectos de Brillo</p>
                      <p className="text-sm text-muted-foreground">Glow effects en elementos</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Modo Compacto</p>
                      <p className="text-sm text-muted-foreground">Reducir espaciado en interfaz</p>
                    </div>
                    <Switch />
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Settings;
