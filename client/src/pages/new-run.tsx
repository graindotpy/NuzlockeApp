import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Layout } from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useNuzlockeStore } from "@/hooks/use-nuzlocke-store";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { insertNuzlockeRunSchema } from "@shared/schema";
import { pokemonGames, nuzlockeRules } from "@/lib/pokemon-data";
import { useLocation } from "wouter";
import { ArrowLeft, Gamepad2 } from "lucide-react";
import { z } from "zod";

const formSchema = insertNuzlockeRunSchema.extend({
  selectedRules: z.array(z.string()).optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function NewRun() {
  const [, setLocation] = useLocation();
  const { setCurrentRun } = useNuzlockeStore();
  const { toast } = useToast();
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      game: "",
      rules: {},
      badges: 0,
      isActive: true,
      selectedRules: ["catch-first", "nickname-all", "release-fainted"],
    },
  });

  const createRunMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const { selectedRules, ...runData } = data;
      const rules = nuzlockeRules.reduce((acc, rule) => {
        acc[rule.id] = selectedRules?.includes(rule.id) || false;
        return acc;
      }, {} as Record<string, boolean>);

      const response = await apiRequest('POST', '/api/runs', {
        ...runData,
        rules,
      });
      return response.json();
    },
    onSuccess: (run) => {
      setCurrentRun(run);
      toast({
        title: "Nuzlocke Run Created!",
        description: `${run.name} has been created successfully.`,
      });
      setLocation("/");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create Nuzlocke run. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    createRunMutation.mutate(data);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/")}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Create New Nuzlocke Run</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Set up your new Pokémon adventure with custom rules and settings
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Basic Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Gamepad2 className="h-5 w-5" />
                    <span>Basic Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Run Name */}
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Run Name</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="My Epic Fire Red Adventure" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Game Selection */}
                  <FormField
                    control={form.control}
                    name="game"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Pokémon Game</FormLabel>
                        <FormControl>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a Pokémon game" />
                            </SelectTrigger>
                            <SelectContent>
                              {pokemonGames.map((game) => (
                                <SelectItem key={game.id} value={game.id}>
                                  {game.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Nuzlocke Rules */}
              <Card>
                <CardHeader>
                  <CardTitle>Nuzlocke Rules</CardTitle>
                </CardHeader>
                <CardContent>
                  <FormField
                    control={form.control}
                    name="selectedRules"
                    render={() => (
                      <FormItem>
                        <div className="space-y-4">
                          {nuzlockeRules.map((rule) => (
                            <FormField
                              key={rule.id}
                              control={form.control}
                              name="selectedRules"
                              render={({ field }) => {
                                return (
                                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(rule.id)}
                                        onCheckedChange={(checked) => {
                                          const currentRules = field.value || [];
                                          if (checked) {
                                            field.onChange([...currentRules, rule.id]);
                                          } else {
                                            field.onChange(
                                              currentRules.filter((value) => value !== rule.id)
                                            );
                                          }
                                        }}
                                      />
                                    </FormControl>
                                    <div className="space-y-1 leading-none">
                                      <FormLabel className="text-sm font-medium">
                                        {rule.name}
                                      </FormLabel>
                                    </div>
                                  </FormItem>
                                );
                              }}
                            />
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            </div>

            {/* Game Preview */}
            {form.watch("game") && (
              <Card>
                <CardHeader>
                  <CardTitle>Game Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gradient-to-r from-pokemon-blue to-pokemon-red p-6 rounded-lg text-white">
                    <h3 className="text-xl font-bold mb-2">
                      {pokemonGames.find(g => g.id === form.watch("game"))?.name}
                    </h3>
                    <p className="opacity-90">
                      Ready to begin your Nuzlocke adventure! This game features classic Pokémon gameplay 
                      with all the locations and bosses you'll encounter on your journey.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Submit Button */}
            <div className="flex justify-end space-x-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setLocation("/")}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={createRunMutation.isPending}
                className="bg-pokemon-red text-white hover:bg-red-600"
              >
                {createRunMutation.isPending ? "Creating..." : "Create Nuzlocke Run"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </Layout>
  );
}
