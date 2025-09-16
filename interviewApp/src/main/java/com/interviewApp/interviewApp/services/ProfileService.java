package com.interviewApp.interviewApp.services;

import com.interviewApp.interviewApp.entities.Profile;
import com.interviewApp.interviewApp.exception.EntityNotFoundException;
import com.interviewApp.interviewApp.repository.ProfileRepository;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@NoArgsConstructor
@AllArgsConstructor
@Service
public class ProfileService {
    @Autowired
    private ProfileRepository profileRepository;


    public Profile findById(Long id){
        return profileRepository.findById(id).orElseThrow(()-> new EntityNotFoundException("Profile with this id not found"));
    }

    public Profile update(Long id, Profile updated){
        Profile profile = profileRepository.findById(id).orElseThrow(()-> new EntityNotFoundException("Profile with this id not found"));
        profile.setAddress(updated.getAddress());
        profile.setPresentation(updated.getPresentation());
        profile.setImage(updated.getImage());
        profile.setPhone(updated.getPhone());
        return profile;
    }

}
