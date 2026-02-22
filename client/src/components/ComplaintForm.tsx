import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertComplaintSchema } from "@shared/schema";
import { useCreateComplaint } from "@/hooks/use-complaints";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Send, Droplet, Wrench, AlertTriangle, Truck } from "lucide-react";
import { z } from "zod";
import { motion } from "framer-motion";

// Schema for the form, using the shared insert schema
const formSchema = insertComplaintSchema;
type FormData = z.infer<typeof formSchema>;

export function ComplaintForm() {
  const { toast } = useToast();
  const createMutation = useCreateComplaint();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      mobile: "",
      address: "",
      problemType: "No Water Supply",
      description: "",
      photoUrl: "", // Optional
    },
  });

  async function onSubmit(data: FormData) {
    try {
      await createMutation.mutateAsync(data);
      toast({
        title: "सफलता! (Success)",
        description: "आपकी शिकायत दर्ज कर ली गई है। (Your complaint has been registered.)",
        className: "bg-green-50 border-green-200 text-green-900",
      });
      form.reset();
    } catch (error) {
      toast({
        title: "त्रुटि (Error)",
        description: "शिकायत दर्ज करने में विफल। कृपया पुन: प्रयास करें।",
        variant: "destructive",
      });
    }
  }

  const problemTypes = [
    { value: "No Water Supply", label: "पानी नहीं आ रहा (No Water Supply)", icon: Droplet, color: "text-blue-500" },
    { value: "Pipe Leakage", label: "पाइप लीक (Pipe Leakage)", icon: Wrench, color: "text-orange-500" },
    { value: "Dirty Water", label: "गंदा पानी (Dirty Water)", icon: AlertTriangle, color: "text-yellow-600" },
    { value: "Water Tanker Request", label: "टैंकर की मांग (Water Tanker)", icon: Truck, color: "text-green-600" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="shadow-xl shadow-primary/5 border-primary/10 overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600" />
        <CardHeader className="bg-slate-50/50 pb-8">
          <CardTitle className="text-2xl md:text-3xl text-primary font-display font-bold text-center">
            शिकायत दर्ज करें
          </CardTitle>
          <CardDescription className="text-center text-base">
            कृपया नीचे दिए गए फॉर्म में अपनी समस्या का विवरण भरें
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 md:p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base font-semibold text-slate-700">नाम (Name)</FormLabel>
                      <FormControl>
                        <Input placeholder="अपना पूरा नाम लिखें" className="h-12 bg-slate-50" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base font-semibold text-slate-700">मोबाइल नंबर (Mobile)</FormLabel>
                      <FormControl>
                        <Input placeholder="10 अंकों का मोबाइल नंबर" maxLength={10} className="h-12 bg-slate-50" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-semibold text-slate-700">पता / गांव / शहर (Address)</FormLabel>
                    <FormControl>
                      <Input placeholder="वार्ड नं, गली, मकान नं..." className="h-12 bg-slate-50" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="problemType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-semibold text-slate-700">समस्या का प्रकार (Problem Type)</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-12 bg-slate-50">
                          <SelectValue placeholder="समस्या चुनें" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {problemTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value} className="py-3 cursor-pointer">
                            <div className="flex items-center gap-3">
                              <type.icon className={`w-5 h-5 ${type.color}`} />
                              <span className="font-medium">{type.label}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-semibold text-slate-700">समस्या का विवरण (Description)</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="विस्तार से बताएं..." 
                        className="min-h-[120px] bg-slate-50 resize-none text-base" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 text-sm text-blue-800 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                <p>
                  शिकायत दर्ज करने के बाद आपको एक पावती (Acknowledgment) नहीं मिलेगी, लेकिन हमारा विभाग आपकी समस्या का जल्द से जल्द समाधान करेगा।
                </p>
              </div>

              <Button 
                type="submit" 
                className="w-full h-14 text-lg font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all"
                disabled={createMutation.isPending}
              >
                {createMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    कृपया प्रतीक्षा करें...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-5 w-5" />
                    शिकायत दर्ज करें (Submit)
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
