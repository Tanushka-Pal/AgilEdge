"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BurnoutGauge } from "@/components/ui/burnout-gauge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Users,
  Plus,
  Search,
  Filter,
  UserPlus,
  Settings,
  AlertTriangle,
  TrendingUp,
  Calendar,
  Mail,
} from "lucide-react"

// Mock data
const teams = [
  {
    id: "1",
    name: "Frontend Team",
    description: "Responsible for user interface and experience",
    memberCount: 5,
    averageBurnout: 35,
    currentSprint: "Sprint 23",
    velocity: 42,
    members: [
      {
        id: "1",
        name: "Sarah Johnson",
        role: "Senior Frontend Developer",
        email: "sarah@company.com",
        burnoutScore: 25,
        storyPointsCompleted: 18,
        storyPointsAssigned: 21,
        overtimeHours: 2,
        mood: "happy" as const,
        joinDate: "2023-01-15",
        skills: ["React", "TypeScript", "CSS"],
      },
      {
        id: "2",
        name: "Mike Chen",
        role: "Frontend Developer",
        email: "mike@company.com",
        burnoutScore: 65,
        storyPointsCompleted: 12,
        storyPointsAssigned: 18,
        overtimeHours: 8,
        mood: "stressed" as const,
        joinDate: "2023-03-20",
        skills: ["Vue.js", "JavaScript", "SCSS"],
      },
    ],
  },
  {
    id: "2",
    name: "Backend Team",
    description: "API development and database management",
    memberCount: 4,
    averageBurnout: 45,
    currentSprint: "Sprint 23",
    velocity: 38,
    members: [
      {
        id: "3",
        name: "Emily Davis",
        role: "Backend Developer",
        email: "emily@company.com",
        burnoutScore: 40,
        storyPointsCompleted: 15,
        storyPointsAssigned: 16,
        overtimeHours: 3,
        mood: "neutral" as const,
        joinDate: "2022-11-10",
        skills: ["Node.js", "Python", "PostgreSQL"],
      },
      {
        id: "4",
        name: "Alex Rodriguez",
        role: "DevOps Engineer",
        email: "alex@company.com",
        burnoutScore: 80,
        storyPointsCompleted: 8,
        storyPointsAssigned: 15,
        overtimeHours: 12,
        mood: "overwhelmed" as const,
        joinDate: "2023-02-05",
        skills: ["Docker", "Kubernetes", "AWS"],
      },
    ],
  },
  {
    id: "3",
    name: "QA Team",
    description: "Quality assurance and testing",
    memberCount: 3,
    averageBurnout: 28,
    currentSprint: "Sprint 23",
    velocity: 25,
    members: [
      {
        id: "5",
        name: "Lisa Wang",
        role: "QA Lead",
        email: "lisa@company.com",
        burnoutScore: 30,
        storyPointsCompleted: 12,
        storyPointsAssigned: 14,
        overtimeHours: 1,
        mood: "happy" as const,
        joinDate: "2022-08-15",
        skills: ["Selenium", "Jest", "Cypress"],
      },
    ],
  },
]

export default function TeamsPage() {
  const [selectedTeam, setSelectedTeam] = useState(teams[0])
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false)
  const [isCreateTeamOpen, setIsCreateTeamOpen] = useState(false)

  const filteredTeams = teams.filter(
    (team) =>
      team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      team.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Team Management</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your teams, monitor wellness, and optimize performance
          </p>
        </div>
        <div className="flex space-x-3">
          <Dialog open={isCreateTeamOpen} onOpenChange={setIsCreateTeamOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Team
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Team</DialogTitle>
                <DialogDescription>Set up a new team with initial configuration</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="teamName">Team Name</Label>
                  <Input id="teamName" placeholder="Enter team name" />
                </div>
                <div>
                  <Label htmlFor="teamDescription">Description</Label>
                  <Input id="teamDescription" placeholder="Brief description of the team" />
                </div>
                <div>
                  <Label htmlFor="teamType">Team Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select team type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="development">Development</SelectItem>
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="qa">Quality Assurance</SelectItem>
                      <SelectItem value="devops">DevOps</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsCreateTeamOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsCreateTeamOpen(false)}>Create Team</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search teams..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </Button>
      </div>

      {/* Teams Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTeams.map((team) => (
          <Card
            key={team.id}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedTeam.id === team.id ? "ring-2 ring-blue-500" : ""
            }`}
            onClick={() => setSelectedTeam(team)}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{team.name}</CardTitle>
                <BurnoutGauge value={team.averageBurnout} size="small" />
              </div>
              <CardDescription>{team.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center">
                    <Users className="w-4 h-4 mr-2" />
                    {team.memberCount} members
                  </span>
                  <Badge variant="outline">{team.currentSprint}</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Team Velocity</span>
                  <span className="font-medium">{team.velocity} SP</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Avg. Burnout</span>
                  <span
                    className={`font-medium ${
                      team.averageBurnout <= 30
                        ? "text-green-600"
                        : team.averageBurnout <= 60
                          ? "text-yellow-600"
                          : "text-red-600"
                    }`}
                  >
                    {team.averageBurnout}%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Team Details */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                {selectedTeam.name} Details
              </CardTitle>
              <CardDescription>{selectedTeam.description}</CardDescription>
            </div>
            <div className="flex space-x-2">
              <Dialog open={isAddMemberOpen} onOpenChange={setIsAddMemberOpen}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Add Member
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add Team Member</DialogTitle>
                    <DialogDescription>Invite a new member to {selectedTeam.name}</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="memberEmail">Email Address</Label>
                      <Input id="memberEmail" type="email" placeholder="member@company.com" />
                    </div>
                    <div>
                      <Label htmlFor="memberRole">Role</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="developer">Developer</SelectItem>
                          <SelectItem value="senior-developer">Senior Developer</SelectItem>
                          <SelectItem value="lead">Team Lead</SelectItem>
                          <SelectItem value="qa">QA Engineer</SelectItem>
                          <SelectItem value="designer">Designer</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setIsAddMemberOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={() => setIsAddMemberOpen(false)}>
                        <Mail className="w-4 h-4 mr-2" />
                        Send Invitation
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              <Button size="sm" variant="outline">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="members" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="members">Members</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="wellness">Wellness</TabsTrigger>
            </TabsList>

            <TabsContent value="members" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedTeam.members.map((member) => (
                  <div key={member.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-medium">{member.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{member.role}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">{member.email}</p>
                      </div>
                      <BurnoutGauge value={member.burnoutScore} size="small" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Sprint Progress</span>
                        <span>
                          {member.storyPointsCompleted}/{member.storyPointsAssigned} SP
                        </span>
                      </div>
                      <Progress
                        value={(member.storyPointsCompleted / member.storyPointsAssigned) * 100}
                        className="h-2"
                      />

                      <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                        <span>Joined: {new Date(member.joinDate).toLocaleDateString()}</span>
                        <div className="flex space-x-1">
                          {member.skills.slice(0, 2).map((skill, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {member.skills.length > 2 && (
                            <Badge variant="secondary" className="text-xs">
                              +{member.skills.length - 2}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="performance" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Team Velocity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{selectedTeam.velocity}</div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Story Points/Sprint</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Sprint Success Rate</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">85%</div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Last 6 sprints</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Blocked Tasks</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">3</div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Currently blocked</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Performance Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-gray-500">
                    Performance charts would be rendered here
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="wellness" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <AlertTriangle className="w-5 h-5 mr-2" />
                      Wellness Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <BurnoutGauge value={selectedTeam.averageBurnout} size="large" />
                    <div className="mt-4 space-y-2">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Team Average Burnout Score</p>
                      <div className="flex justify-center space-x-4 text-xs">
                        <span className="flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                          Low Risk: 0-30%
                        </span>
                        <span className="flex items-center">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full mr-1"></div>
                          Medium: 31-60%
                        </span>
                        <span className="flex items-center">
                          <div className="w-2 h-2 bg-red-500 rounded-full mr-1"></div>
                          High: 61-100%
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Wellness Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full justify-start bg-transparent" variant="outline">
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule Team Check-in
                    </Button>
                    <Button className="w-full justify-start bg-transparent" variant="outline">
                      <Mail className="w-4 h-4 mr-2" />
                      Send Wellness Survey
                    </Button>
                    <Button className="w-full justify-start bg-transparent" variant="outline">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      View Wellness Trends
                    </Button>
                    <Button className="w-full justify-start bg-transparent" variant="outline">
                      <Users className="w-4 h-4 mr-2" />
                      Schedule 1:1 Meetings
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>At-Risk Members</CardTitle>
                  <CardDescription>Team members with burnout scores above 60%</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {selectedTeam.members
                      .filter((member) => member.burnoutScore > 60)
                      .map((member) => (
                        <div
                          key={member.id}
                          className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800"
                        >
                          <div className="flex items-center">
                            <div className="w-8 h-8 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mr-3">
                              <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400" />
                            </div>
                            <div>
                              <p className="font-medium text-red-900 dark:text-red-100">{member.name}</p>
                              <p className="text-sm text-red-700 dark:text-red-300">
                                Burnout Score: {member.burnoutScore}% | {member.overtimeHours}h overtime
                              </p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline">
                            Take Action
                          </Button>
                        </div>
                      ))}
                    {selectedTeam.members.filter((member) => member.burnoutScore > 60).length === 0 && (
                      <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                        No team members at high risk currently 🎉
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
