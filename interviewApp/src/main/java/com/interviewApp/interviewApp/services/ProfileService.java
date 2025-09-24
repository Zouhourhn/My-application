package com.interviewApp.interviewApp.services;

import com.interviewApp.interviewApp.dtos.UpdateProfileRequest;
import com.interviewApp.interviewApp.entities.Profile;
import com.interviewApp.interviewApp.entities.User;
import com.interviewApp.interviewApp.exception.EntityNotFoundException;
import com.interviewApp.interviewApp.exception.InvalidEntityException;
import com.interviewApp.interviewApp.repository.ProfileRepository;
import com.interviewApp.interviewApp.repository.UserRepository;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@NoArgsConstructor
@AllArgsConstructor
@Service
public class ProfileService {
    @Autowired
    private ProfileRepository profileRepository;
    @Autowired
    private UserRepository userRepository;

    private static final String UPLOAD_DIR = "uploads/";

    public Profile findById(Long id){
        return profileRepository.findById(id).orElseThrow(()-> new EntityNotFoundException("Profile with this id not found"));
    }

    public UpdateProfileRequest update(Long id, UpdateProfileRequest request){
        Profile profile = profileRepository.findById(id).orElseThrow(()-> new EntityNotFoundException("Profile with this id not found"));
        profile.setAddress(request.getAddress());
        profile.setPresentation(request.getPresentation());
        profile.setPhone(request.getPhone());
        User user = userRepository.findById(request.getUserId()).orElseThrow(()->new EntityNotFoundException("User not found"));
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        userRepository.save(user);
        return request;
    }

    public String updateImage(Long id,  MultipartFile image) {
        try{
            Profile profile = findById(id);
            // Ensure upload directory exists
            File uploadDir = new File(UPLOAD_DIR);
            if (!uploadDir.exists()) {
                uploadDir.mkdirs();
            }
            // Save image file locally
            String fileName = System.currentTimeMillis() + "_" + image.getOriginalFilename();
            Path path = Paths.get(UPLOAD_DIR + fileName);
            Files.write(path, image.getBytes());

            profile.setImage(fileName);
            profileRepository.save(profile);
            return fileName;
        }catch(Exception e){
            throw new InvalidEntityException(e.getMessage());
        }
    }

}
