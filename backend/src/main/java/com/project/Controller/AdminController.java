package com.project.Controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import com.project.Dto.AdminDTO;
import com.project.Service.AdminService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("admin")
@RequiredArgsConstructor
public class AdminController {
    @Autowired
    private AdminService adminService;


	@GetMapping
    public Page<AdminDTO> getAdmin(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    )
    {
        Pageable pageable = PageRequest.of(page, size);
		return adminService.getAllAdmin(pageable);
    }


    @PostMapping
    public AdminDTO addOneAdmin(@RequestBody AdminDTO admin)
    {
	return adminService.addOneAdmin(admin);	
    }

   

    @DeleteMapping("/{id}")
    public void deleteOneAdmin(@PathVariable long id)
    {
    	adminService.deleteOneAdmin(id);	
    }
}
